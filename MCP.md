# Detent MCP: usage plan and design

Decided Dec 5. A remote MCP server at `https://detentui.com/mcp`, on the Worker that already serves the site. Coding agents (Claude Code, Cursor, Claude Desktop, claude.ai) add one URL and can find, read and install Detent.

## What it costs us

**No AI cost.** The server never calls a model. The customer's own agent does the thinking; the server only hands back catalog data.

**Cloudflare requests.** The MCP is stateless: every message is one POST, with no long-lived streams.

| | Requests |
|---|---|
| Connecting (initialize + initialized + tools/list) | 3 |
| A typical task (find, get, install, maybe one more) | 3–5 |
| **One agent session** | **about 8** |

| Scenario | MCP requests a day |
|---|---|
| 50 customers, 3 sessions a day | ~1,200 |
| 500 customers, 3 sessions a day | ~12,000 |
| Directory health checks and crawlers | ~1,000–3,000 |

So the MCP adds roughly 1–15k requests a day. Small next to the site itself.

**CPU.** The catalog is in memory and docs are rendered from it: about 1–3 ms a call. Only Pro calls touch the database (one key check), and the result is kept in memory for 10 minutes per key.

**Customer tokens.** Answers are kept short so they don't eat the agent's context: `find` returns one line per piece (at most 8), `get` returns the agent-facing doc only.

## Cloudflare limits (checked Dec 5 on developers.cloudflare.com)

| | Free | Paid ($5/month) |
|---|---|---|
| Requests | 100,000 a day, reset 00:00 UTC | 10M a month included, then $0.30 per million |
| CPU per request | 10 ms | 30 s default |
| Over the limit | Error 1027 / 429 to visitors | Billed; blocked only at the spending limit you set |
| Static asset requests | Free and unlimited, **unless the Worker runs first for that path** | Same |

On Dec 5 the account was on Free, at 63,460 of 100,000 requests by midday. It moved to Paid the same day, with a $10 spending limit (usage blocks there) and email alerts at $1 and $5.

## Where today's requests come from

`wrangler.jsonc` runs the Worker first for every path except `/_next/static/*` and the OG images. That includes `/media/*`, served with `max-age=0`. Every image on a page is a billed Worker request:

| Page | Images through the Worker |
|---|---|
| `/` | 27 |
| `/pro` | 40 |

A home page visit is about 28 Worker requests; a `/pro` visit about 41. Images are likely most of the 63k.

PostHog also goes through the Worker: `next.config.ts` rewrites `/ingest/*` to PostHog, so every analytics event and session-recording batch is a Worker request too. Worth measuring once the dashboard's per-path numbers are available; a PostHog managed reverse proxy on its own subdomain would take it off the Worker.

## The plan

1. **Take the $5 plan.** No daily cap, no 10 ms wall. Done by the owner in the dashboard.
2. **Serve images as static assets.** `!/media/*` and the two icons are now excluded from `run_worker_first` in `wrangler.jsonc` (not deployed yet), so they stop counting as Worker requests. They are free and unlimited that way, and faster. Nothing in `src/proxy.ts` needs to see them (the site lock is off in production).
3. **Rate-limit `/mcp` before the Worker.** A Cloudflare WAF rate limiting rule (Security → WAF → Rate limiting rules; Free includes one rule): path equals `/mcp`, more than 100 requests in 10 seconds from one IP, block for 10 seconds. Blocked requests never reach the Worker, so they don't count.
4. **Inside the server:** 64 KB body cap, GET answers 405 to stream requests (no open connections), key checks cached 10 minutes, at most 30 key checks a minute per IP so nobody can hammer the database.

## Tools (v1)

| Tool | What it does | Needs a key |
|---|---|---|
| `find` | Pieces for what the agent is building, with when to use and when not | No |
| `get` | One piece's full doc: when to use, placement, props, example, install | No |
| `install` | The exact steps and one command for a set of pieces, Pro setup included | No (Pro pieces say what they need) |
| `plan` | A whole-page plan (agent dashboard, settings, onboarding…) with the pieces to use | Yes |
| `check_key` | Tests the Pro key and says exactly what to fix | Uses the key |

Pro pieces show up in `find` with a one-line pitch, so every search shows what Pro adds. Code is never sent through the MCP: installs go through the shadcn CLI as today.

**v2:** `review` (check the agent's UI against Detent's rules, from the `ui-review` skill). **With the starter:** `add_system` (wire approvals, activity or runs into the customer's app).

## Connecting

```bash
claude mcp add --transport http detent https://detentui.com/mcp
```

Pro: add `--header "Authorization: Bearer dtnt_…"`. The same key also goes in `.env.local` as `DETENT_PRO_KEY`, where `shadcn add` reads it.

## Listing (free)

The official MCP registry, Smithery, Cursor's directory, Claude's connector directory.
