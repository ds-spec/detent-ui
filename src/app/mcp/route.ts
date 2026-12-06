/* The Detent MCP server: Streamable HTTP, stateless. Every message is one POST answered with JSON; there are no
   sessions and no open streams, so each agent call is exactly one Worker request. Usage plan and design: MCP.md. */
import { INSTRUCTIONS, TOOLS, callTool, catalogSize } from '@/lib/mcp/tools'
import { SITE } from '@/catalog/pro'

const SERVER = { name: 'detent', title: 'Detent', version: '1.0.0', websiteUrl: SITE }
const VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05']
const MAX_BODY = 64 * 1024

const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, POST, OPTIONS',
  'access-control-allow-headers': 'authorization, content-type, accept, mcp-protocol-version, mcp-session-id, last-event-id',
  'access-control-expose-headers': 'mcp-protocol-version',
}
const NO_STORE = { 'cache-control': 'no-store', ...CORS }

type Message = { jsonrpc?: string; id?: string | number | null; method?: string; params?: Record<string, unknown> }
type Reply = { jsonrpc: '2.0'; id: string | number | null; result?: unknown; error?: { code: number; message: string } }

const ok = (id: Reply['id'], result: unknown): Reply => ({ jsonrpc: '2.0', id, result })
const fail = (id: Reply['id'], code: number, message: string): Reply => ({ jsonrpc: '2.0', id, error: { code, message } })

async function handle(msg: Message, req: Request): Promise<Reply | null> {
  if (!msg || typeof msg !== 'object' || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') return fail(msg?.id ?? null, -32600, 'Invalid request')
  const id = msg.id
  // Notifications (no id) get no answer.
  if (id === undefined || id === null) return null

  switch (msg.method) {
    case 'initialize': {
      const asked = String(msg.params?.protocolVersion ?? '')
      return ok(id, { protocolVersion: VERSIONS.includes(asked) ? asked : VERSIONS[0], capabilities: { tools: { listChanged: false } }, serverInfo: SERVER, instructions: INSTRUCTIONS })
    }
    case 'ping':
      return ok(id, {})
    case 'tools/list':
      return ok(id, { tools: TOOLS })
    case 'tools/call': {
      const name = String(msg.params?.name ?? '')
      const args = (msg.params?.arguments ?? {}) as Record<string, unknown>
      const key = req.headers.get('authorization')?.trim().replace(/^Bearer\b/i, '').trim() || null
      const ip = req.headers.get('cf-connecting-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'local'
      try {
        const result = await callTool(name, args, { key, ip })
        if (!result) return fail(id, -32602, `Unknown tool: ${name}`)
        return ok(id, { content: [{ type: 'text', text: result.text }], isError: !!result.isError })
      } catch {
        return ok(id, { content: [{ type: 'text', text: 'Something went wrong on the Detent side. Try again in a moment.' }], isError: true })
      }
    }
    // Asked by some clients even though we don't offer them: answer empty rather than with an error.
    case 'prompts/list':
      return ok(id, { prompts: [] })
    case 'resources/list':
      return ok(id, { resources: [] })
    case 'resources/templates/list':
      return ok(id, { resourceTemplates: [] })
    default:
      return fail(id, -32601, `Method not found: ${msg.method}`)
  }
}

export async function POST(req: Request) {
  const length = Number(req.headers.get('content-length') ?? 0)
  if (length > MAX_BODY) return Response.json(fail(null, -32600, 'Request too large'), { status: 413, headers: NO_STORE })
  const raw = await req.text()
  if (raw.length > MAX_BODY) return Response.json(fail(null, -32600, 'Request too large'), { status: 413, headers: NO_STORE })

  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return Response.json(fail(null, -32700, 'Parse error'), { status: 400, headers: NO_STORE })
  }

  const headers = { ...NO_STORE, 'mcp-protocol-version': VERSIONS[0] }
  if (Array.isArray(body)) {
    if (body.length > 20) return Response.json(fail(null, -32600, 'Too many messages in one request'), { status: 400, headers: NO_STORE })
    const replies = (await Promise.all(body.map((m) => handle(m as Message, req)))).filter((r): r is Reply => !!r)
    return replies.length ? Response.json(replies, { headers }) : new Response(null, { status: 202, headers: NO_STORE })
  }
  const reply = await handle(body as Message, req)
  return reply ? Response.json(reply, { headers }) : new Response(null, { status: 202, headers: NO_STORE })
}

/* No server-to-client stream: a client asking for one is told so (405), which the spec allows, and no connection stays
   open. Anyone opening the URL in a browser gets a short note on how to connect. */
export async function GET(req: Request) {
  if ((req.headers.get('accept') ?? '').includes('text/event-stream')) return new Response(null, { status: 405, headers: { allow: 'POST', ...NO_STORE } })
  const size = catalogSize()
  const text = [
    '# Detent MCP server',
    '',
    `This is the MCP server for Detent (${SITE}): ${size.components} components, ${size.blocks} blocks and ${size.templates} templates your coding agent can find, read and install.`,
    '',
    'Connect it in Claude Code:',
    '',
    `    claude mcp add --transport http detent ${SITE}/mcp`,
    '',
    `Other editors, and connecting a Pro key: ${SITE}/docs#mcp`,
    '',
  ].join('\n')
  return new Response(text, { headers: { 'content-type': 'text/markdown; charset=utf-8', 'cache-control': 'public, max-age=3600', ...CORS } })
}

export async function DELETE() {
  return new Response(null, { status: 405, headers: { allow: 'GET, POST', ...NO_STORE } })
}

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: { ...CORS, 'access-control-max-age': '86400' } })
}
