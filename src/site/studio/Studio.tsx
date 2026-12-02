"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { CONTACT } from "@/catalog/trust";
import { ArrowRight, Check } from "@/lab/icons";
import { useTheme } from "@/lab/lib/hooks";
import { Piece } from "@/site/home/long/Home";
import {
  siAnthropic,
  siClaude,
  siClerk,
  siCloudflare,
  siDrizzle,
  siFigma,
  siFramer,
  siGithub,
  siGooglegemini,
  siHuggingface,
  siIntercom,
  siLangchain,
  siLinear,
  siNextdotjs,
  siNodedotjs,
  siPosthog,
  siPostgresql,
  siPrisma,
  siRadixui,
  siReact,
  siRedis,
  siResend,
  siSentry,
  siShadcnui,
  siStripe,
  siSupabase,
  siTailwindcss,
  siTurso,
  siTypescript,
  siVercel,
  siVite,
} from "simple-icons";
import {
  H2 as H2_BASE,
  Leaf,
  PILL_SOFT,
  SECTION,
  WRAP,
} from "@/site/home/long/parts";
import { BlockPiece, TemplatePiece } from "@/site/library/Library";
import { Mark } from "@/site/parts";

const HeroGradient = dynamic(() => import("./HeroGradient"), { ssr: false });
import { voice } from "@/site/quotes";
import { Face } from "@/site/VoiceRail";

/* Detent Studio, in Detent's own language: the home's rounded sheets, centred headings with a grey second line,
   segmented tabs and live pieces everywhere. The hero takes its calm and its small type from studio sites like
   Aceternity; everything below it is Detent's: process and services as tabs over a live piece, the products that
   prove the craft, pricing as a quote after a call, questions, and one closing call. */

/* A touch more air between letters than the rest of the site: calmer, closer to the studio sites */
const HH = H2_BASE.replace("tracking-[-0.05em]", "tracking-[-0.032em]");

/* Booking goes straight to the calendar: no form before it */
const BOOK = "https://cal.com/deep-builds";
const LIMIT = "Two builds a month";
const BTN_BLUE =
  "ring-focus inline-flex h-10 items-center gap-2 rounded-full bg-[#111] px-5 text-[14px] text-white shadow-[inset_0_1px_0_rgb(255_255_255/.2),0_1px_2px_rgb(0_0_0/.15)] transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.98]";

/* Conicorn's opening, used everywhere: words rise into place, one after another, the first time they come into view */
function Rise({
  text,
  className = "",
  delay = 0,
  quiet,
  dim = "text-quiet",
}: {
  text: string;
  className?: string;
  delay?: number;
  quiet?: string;
  dim?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setSeen(true), io.disconnect()),
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const words = text.split(" ");
  const rest = quiet ? quiet.split(" ") : [];
  const word = (w: string, i: number, q: boolean) => (
    <span
      key={`${q}${i}`}
      className="inline-block overflow-hidden pb-[0.16em] -mb-[0.08em] align-bottom"
    >
      <span
        className={`inline-block transition-transform duration-[900ms] [transition-timing-function:cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${q ? dim : ""}`}
        style={{
          transform: seen ? "translateY(0)" : "translateY(105%)",
          transitionDelay: `${delay + (q ? words.length + i : i) * 45}ms`,
        }}
      >
        {w}
      </span>
      {" "}
    </span>
  );
  return (
    <span ref={ref} className={className}>
      {words.map((w, i) => word(w, i, false))}
      {rest.length > 0 && <br className="hidden sm:block" />}
      {rest.map((w, i) => word(w, i, true))}
    </span>
  );
}

/* The hero's light: shadergradient.co's plane in Detent's blue and rose over deep violet, darkened behind the words */
function HeroShader() {
  const [still, setStill] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(
      () => setStill(matchMedia("(prefers-reduced-motion: reduce)").matches),
      0,
    );
    return () => clearTimeout(t);
  }, []);
  return (
    <div
      aria-hidden
      className="studio-shader pointer-events-none absolute inset-0"
    >
      <HeroGradient still={still} />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 45% at 50% 46%, rgb(7 7 10/.72), rgb(7 7 10/.35) 60%, transparent 85%), linear-gradient(to bottom, rgb(7 7 10/.25), transparent 30%, transparent 70%, rgb(7 7 10/.85))",
        }}
      />
    </div>
  );
}

/* 1. Hero */
function Hero() {
  return (
    <section
      data-theme="dark"
      className="relative flex min-h-[calc(100dvh-140px)] flex-col items-center justify-center bg-[#0a0a0a] px-6 py-24 text-center text-white"
    >
      <HeroShader />
      <div className="relative flex items-center gap-3 text-[15px] tracking-[0.01em] text-white/70">
        <span className="studio-pop">
          <Mark size={20} still />
        </span>
        <Rise text="Detent Studio" />
      </div>
      <h1 className="relative mt-8 max-w-[920px] text-[clamp(36px,4.6vw,64px)] font-normal leading-[1.04] tracking-[-0.035em]">
        <Rise
          text="We design and build"
          delay={250}
          quiet="AI products that look funded."
          dim="text-white/60"
        />
      </h1>
      <p className="studio-fade relative mt-8 max-w-[480px] text-[15px] leading-[1.6] text-white/70">
        Landing pages, AI chat, agent runs and dashboards for AI startups,
        designed in your brand and shipped as code you own, from the people who
        make Detent.
      </p>
      <div className="studio-fade relative mt-10 flex items-center gap-5">
        <a
          href={BOOK}
          target="_blank"
          rel="noopener noreferrer"
          className="ring-focus group inline-flex h-10 items-center gap-2 rounded-full bg-white px-5 text-[14px] text-black transition-transform duration-150 active:scale-[0.97]"
        >
          Book a 30-min call
          <ArrowRight
            size={13}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </a>
        <a
          href="#work"
          className="text-[14px] text-white/60 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
        >
          See the work
        </a>
      </div>
      <p className="studio-fade relative mt-5 text-[12.5px] text-white/50">
        {LIMIT} · Fixed price · 50% to start
      </p>
      <div className="studio-fade absolute inset-x-5 bottom-8 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-2.5">
        <div className="flex -space-x-2">
          {(["josh", "mihir", "ana", "alex", "adeline"] as const).map((id) => (
            <Face
              key={id}
              v={voice(id)}
              size={24}
              className="shadow-[0_0_0_2px_#0a0a0a]"
            />
          ))}
        </div>
        <p className="text-center text-[12px] text-white/60">
          Detent UI is used by Nuanced and praised by builders at Amboras (YC),
          Laravel Cloud and ex-Snap
        </p>
      </div>
      <style>{`
        .studio-pop { opacity: 0; transform: scale(.7) rotate(-40deg); animation: studio-pop 900ms cubic-bezier(.2,.8,.2,1) 100ms forwards }
        .studio-fade { opacity: 0; animation: studio-fade 900ms ease 1100ms forwards }
        .studio-shader { opacity: 0; animation: studio-fade 1800ms ease 300ms forwards }
        @keyframes studio-pop { to { opacity: 1; transform: none } }
        @keyframes studio-fade { to { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .studio-pop, .studio-fade, .studio-shader { animation: none; opacity: 1; transform: none } }
      `}</style>
    </section>
  );
}

/* Film grain for the painted backdrops, so the colour reads as a surface and not a CSS gradient */
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/* Black fields with a soft grey light, one per row, so the work is the only colour */
const PAINT = [
  "radial-gradient(90% 80% at 15% 0%, #3a3a3d 0%, transparent 60%), radial-gradient(80% 80% at 100% 100%, #1c1c1e 0%, transparent 60%), #0c0c0d",
  "radial-gradient(90% 80% at 85% 0%, #38383b 0%, transparent 60%), radial-gradient(80% 80% at 0% 100%, #1a1a1c 0%, transparent 60%), #0c0c0d",
  "radial-gradient(90% 80% at 15% 0%, #3a3a3d 0%, transparent 60%), radial-gradient(80% 80% at 100% 100%, #1c1c1e 0%, transparent 60%), #0c0c0d",
  "radial-gradient(90% 80% at 85% 0%, #38383b 0%, transparent 60%), radial-gradient(80% 80% at 0% 100%, #1a1a1c 0%, transparent 60%), #0c0c0d",
];

/* The work, the way Cursor shows its product: one row per kind of build, the words on one side and the real,
   working screen on a painted field on the other, sides alternating as you scroll */
const ROWS: {
  title: string;
  rest: string;
  link: string;
  href: string;
  view: () => ReactNode;
}[] = [
  {
    title: "Agent apps that show their work.",
    rest: "Sessions, a thread that streams every step, and approvals before the agent acts.",
    link: "Open the Detent workspace",
    href: "/templates/detent",
    view: () => <TemplatePiece id="detent" />,
  },
  {
    title: "Landing pages that sell the product.",
    rest: "Positioning, copy and the live site. Dusk is a security agent’s page, from sky hero to pricing.",
    link: "Open Dusk",
    href: "/templates/dusk",
    view: () => <TemplatePiece id="dusk" />,
  },
  {
    title: "Dashboards that say what changed.",
    rest: "A question goes in, the chart and the sentence that explains it come out.",
    link: "Open Ask your data",
    href: "/components/askchart",
    view: () => <Piece id="askchart" max={1} />,
  },
  {
    title: "Support tools a team can trust.",
    rest: "The agent sorts the inbox, drafts the reply and cites what it read.",
    link: "Open Support inbox",
    href: "/blocks/support-inbox",
    view: () => <BlockPiece id="support-inbox" />,
  },
];
function Work() {
  return (
    <section id="work" className={`${SECTION} scroll-mt-24`}>
      <BigHead
        title="Featured work"
        line="Four things we have built, all live. Go on, use them, then book a call for yours."
      />
      <div className={`${WRAP} !max-w-[1240px] mt-14 flex flex-col gap-4`}>
        {ROWS.map((r, i) => {
          const flip = i % 2 === 1;
          return (
            <article
              key={r.href}
              className={`grid items-stretch gap-3 rounded-[28px] bg-[color-mix(in_oklch,var(--ink)_3.5%,var(--leaf))] p-3 shadow-[inset_0_0_0_1px_var(--line)] ${flip ? "lg:grid-cols-[minmax(0,9fr)_minmax(0,5fr)]" : "lg:grid-cols-[minmax(0,5fr)_minmax(0,9fr)]"}`}
            >
              <div
                className={`flex flex-col justify-center px-5 py-8 sm:px-8 ${flip ? "lg:order-2" : ""}`}
              >
                <p className="max-w-[400px] text-[21px] leading-[1.32] tracking-[-0.02em] text-ink">
                  {r.title} <span className="text-ink-3">{r.rest}</span>
                </p>
                <Link
                  href={r.href}
                  className="group mt-5 inline-flex w-fit items-center gap-1 text-[15px] text-ink underline decoration-[color-mix(in_oklch,var(--ink)_25%,transparent)] underline-offset-4"
                >
                  {r.link}
                  <ArrowRight
                    size={13}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
              <div
                className={`relative aspect-[16/11] overflow-hidden rounded-[20px] ${flip ? "lg:order-1" : ""}`}
                style={{ background: PAINT[i % PAINT.length] }}
              >
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-[.32] mix-blend-overlay"
                  style={{ backgroundImage: GRAIN }}
                />
                <div
                  className={`absolute overflow-hidden rounded-[12px] bg-[var(--surface)] shadow-[0_0_0_1px_rgb(0_0_0/.12),0_30px_80px_-20px_rgb(0_0_0/.5)] transition-transform duration-500 [transition-timing-function:cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-2 ${flip ? "inset-x-[7%] top-[9%] -bottom-6" : "left-[7%] top-[8%] aspect-[16/10] w-full"}`}
                >
                  {r.view()}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <div className="mt-10 flex justify-center px-5">
        <a
          href={BOOK}
          target="_blank"
          rel="noopener noreferrer"
          className={BTN_BLUE}
        >
          Book a call for yours
        </a>
      </div>
    </section>
  );
}


/* Conicorn's section pill, in Detent's tokens */
function Label({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 flex justify-center">
      <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-[color-mix(in_oklch,var(--ink)_5%,transparent)] px-3 text-[11.5px] uppercase tracking-[0.06em] text-ink-2">
        <span className="size-1.5 rounded-full bg-ink" />
        {children}
      </span>
    </div>
  );
}

/* The stack, the way Conicorn sets its integrations: three rows of soft tiles drifting in turn, each a name and its
   mark, with one dark lit circle in the middle that books the call. These are the tools we build with, not clients. */
type SI = { title: string; path: string };
const ECO: [string, SI][][] = [
  [
    ["Next.js", siNextdotjs],
    ["React", siReact],
    ["TypeScript", siTypescript],
    ["Tailwind CSS", siTailwindcss],
    ["shadcn/ui", siShadcnui],
    ["Radix", siRadixui],
    ["Framer", siFramer],
    ["Vite", siVite],
    ["Node.js", siNodedotjs],
    ["Figma", siFigma],
  ],
  [
    ["Claude", siClaude],
    ["Gemini", siGooglegemini],
    ["Hugging Face", siHuggingface],
    ["LangChain", siLangchain],
    ["Vercel", siVercel],
    ["Cloudflare", siCloudflare],
    ["Supabase", siSupabase],
    ["Turso", siTurso],
    ["Postgres", siPostgresql],
    ["Redis", siRedis],
  ],
  [
    ["Stripe", siStripe],
    ["Clerk", siClerk],
    ["Resend", siResend],
    ["Prisma", siPrisma],
    ["Drizzle", siDrizzle],
    ["PostHog", siPosthog],
    ["Sentry", siSentry],
    ["GitHub", siGithub],
    ["Linear", siLinear],
    ["Anthropic", siAnthropic],
  ],
];
const ECO_CSS = `
  .eco-row { animation: eco 70s linear infinite }
  .eco-row.rev { animation-direction: reverse; animation-duration: 80s }
  .eco-row.slow { animation-duration: 90s }
  @keyframes eco { to { transform: translateX(-50%) } }
  @media (prefers-reduced-motion: reduce) { .eco-row { animation: none } }
`;
function Ecosystem() {
  return (
    <section className={`${SECTION} overflow-hidden`}>
      <style>{ECO_CSS}</style>
      <div className="px-5 text-center">
        <Label>The stack</Label>
        <h2 className={HH}>
          <Rise text="Built on what your team already uses." />
        </h2>
      </div>
      <div className="relative mt-14">
        <div className="flex flex-col gap-2.5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          {ECO.map((row, r) => (
            <div
              key={r}
              className={`eco-row flex w-max gap-2.5 ${r === 1 ? "rev" : r === 2 ? "slow" : ""}`}
              style={{ marginLeft: r === 1 ? -90 : r === 2 ? -40 : 0 }}
            >
              {[...row, ...row].map(([name, icon], i) => (
                <div
                  key={i}
                  aria-hidden={i >= row.length}
                  className="flex h-[60px] w-[176px] shrink-0 items-center justify-between rounded-[18px] sm:h-[76px] sm:w-[220px] sm:rounded-[22px] bg-[color-mix(in_oklch,var(--ink)_4%,var(--leaf))] pl-5 pr-4 shadow-[inset_0_0_0_1px_var(--line),inset_0_1px_0_rgb(255_255_255/.6),0_2px_6px_-2px_rgb(0_0_0/.08)]"
                >
                  <span className="text-[14px] tracking-[-0.01em] text-ink-2 sm:text-[15.5px]">
                    {name}
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    width={30}
                    height={30}
                    aria-hidden
                    className="size-6 fill-[var(--ink)] opacity-80 sm:size-[30px]"
                  >
                    <path d={icon.path} />
                  </svg>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div
            aria-hidden
            className="absolute size-[190px] rounded-full sm:size-[260px] opacity-80 blur-[40px]"
            style={{
              background:
                "conic-gradient(from 90deg, #ffd6a8, #ffb3d1, #c9b8ff, #a8d4ff, #ffd6a8)",
            }}
          />
          <a
            href={BOOK}
            target="_blank"
            rel="noopener noreferrer"
            data-theme="dark"
            className="ring-focus pointer-events-auto relative flex size-[128px] flex-col sm:size-[172px] items-center justify-center gap-3 rounded-full text-[14px] text-white transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            style={{
              background:
                "radial-gradient(circle at 50% 30%, #3a3a3e, #0d0d0f 70%)",
              boxShadow:
                "0 0 0 1px rgb(255 255 255/.08), 0 20px 50px -10px rgb(0 0 0/.45), inset 0 1px 0 rgb(255 255 255/.15)",
            }}
          >
            <Mark size={28} still />
            Book a call
          </a>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-[520px] px-5 text-center text-[16px] leading-[1.6] text-ink-3">
        React and Tailwind in your repo, wired to the model, database, auth and
        billing you already run. Nothing to migrate, nothing only we can
        maintain.
      </p>
    </section>
  );
}

/* Who we are. The sentence steps in and out like Rauno's intro, and like Cal.com's headline it carries small
   pictures inside the words. The numbers sit in Basement's hairline grid. */
function Chip({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      className={`mx-[0.12em] inline-flex h-[0.86em] -translate-y-[0.06em] items-center overflow-hidden rounded-[0.22em] align-middle shadow-[0_0_0_1px_var(--line),0_6px_14px_-6px_rgb(0_0_0/.25)] ${className}`}
      style={style}
    >
      {children}
    </span>
  );
}
function Services() {
  /* The bento at the level of the references: quiet cards with a hairline edge, a muted drawing that fades into the
     card, and the title with two grey lines at the bottom left. */
  const card = 'svc-edge group relative flex flex-col overflow-hidden rounded-[20px]'
  const foot = (t: string, d: string) => (
    <div className="relative px-6 pb-6 pt-2">
      <p className="text-[16px] tracking-[-0.01em] text-ink">{t}</p>
      <p className="mt-1.5 max-w-[340px] text-[14px] leading-[1.5] text-ink-3">{d}</p>
    </div>
  )
  return (
    <section className={SECTION}>
      <div className="px-5 text-center">
        <Label>Services</Label>
        <h2 className={HH}>
          <Rise text="What we build." quiet="The screens your AI product needs." />
        </h2>
      </div>
      <style>{SVC_CSS}</style>
      <div className={`${WRAP} !max-w-[1180px] mt-14 grid gap-4 md:grid-cols-3`}>
        <div className={card}>
          <ApproveArt />
          {foot('Agent workflows', 'Runs you can follow, approvals before it acts, and a record of every step.')}
        </div>
        <div className={`${card} md:col-span-2`}>
          <OnboardArt />
          {foot('Onboarding and settings', 'From sign up to the first useful run: connect their tools, set the rules, invite the team.')}
        </div>
        <div className={card}>
          <CiteArt />
          {foot('AI chat', 'Streaming answers, tool calls and sources, on the Vercel AI SDK.')}
        </div>
        <div className={card}>
          <WhyArt />
          {foot('Dashboards', 'Charts on your real data that say what changed and why.')}
        </div>
        <div className={card}>
          <SystemArt />
          {foot('Whole MVPs', 'Brand basics, the landing page and the core screens, planned to a date and shipped.')}
        </div>
      </div>
      <div className={`${WRAP} !max-w-[1180px] mt-4 grid gap-4 md:grid-cols-3`}>
        <div className="svc-iris relative overflow-hidden rounded-[20px] p-7">
          <p className="relative text-[18px] tracking-[-0.02em] text-[#111]">Not sure what to build first?</p>
          <p className="relative mt-2 max-w-[320px] text-[14px] leading-[1.55] text-[#111]/65">Book a 30-minute call. Send your current site and we bring notes on what would move it most.</p>
          <a href={BOOK} target="_blank" rel="noopener noreferrer" className="ring-focus group/b relative mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-[#111] px-5 text-[14px] text-white transition-transform duration-150 active:scale-[0.97]">
            Book a call
            <ArrowRight size={13} className="transition-transform duration-200 group-hover/b:translate-x-0.5" />
          </a>
        </div>
        <div className={`${card} md:col-span-2 md:grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]`}>
          <div className="px-6 pb-6 pt-6">
            <p className="text-[16px] tracking-[-0.01em] text-ink">Your code. Yours for good.</p>
            <p className="mt-1.5 max-w-[340px] text-[14px] leading-[1.5] text-ink-3">React and Tailwind in your repo, on your shadcn theme. No lock-in, no seat fees, and a handoff call so your team keeps building.</p>
            <ul className="mt-5 grid gap-x-4 gap-y-2.5 text-[13px] text-ink-2 max-md:grid-cols-2 max-sm:grid-cols-1">
              {['Source in your repo', 'Your shadcn theme', 'No lock-in', 'A handoff call'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="grid size-4 shrink-0 place-items-center rounded-full text-white" style={{ background: C_GREEN }}><Ico n="check" s={9} /></span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <RepoArt />
        </div>
      </div>
    </section>
  )
}

/* The bento's finish: a hairline brighter at the top that fades down, and quiet hover motion (transform and opacity
   only, one easing, small distances). */
const SVC_CSS = `
  .studio { --svc-bg: color-mix(in oklch, var(--ink) 3.5%, var(--leaf)); --edge-a: rgb(255 255 255 / .95); --edge-b: color-mix(in oklch, var(--ink) 9%, transparent); --faint: color-mix(in oklch, var(--ink) 7%, transparent) }
  [data-theme="dark"] .studio, .studio [data-theme="dark"] { --svc-bg: #111111; --edge-a: rgb(255 255 255 / .14); --edge-b: rgb(255 255 255 / .05); --faint: rgb(255 255 255 / .06) }
  .svc-edge { border: 1px solid transparent; background: linear-gradient(var(--svc-bg), var(--svc-bg)) padding-box, linear-gradient(170deg, var(--edge-a), var(--edge-b) 55%) border-box }
  .svc-iris { background: radial-gradient(70% 90% at 0% 0%, #d9c8ff 0%, transparent 60%), radial-gradient(60% 80% at 45% 0%, #ffe9a8 0%, transparent 60%), radial-gradient(70% 90% at 100% 20%, #ffc4e6 0%, transparent 60%), radial-gradient(80% 90% at 100% 100%, #a8dcff 0%, transparent 60%), #f4eefc }
  .svc-m { transition-property: transform, translate, scale, rotate, opacity, background-color, color, box-shadow; transition-duration: .7s; transition-timing-function: cubic-bezier(.22,1,.36,1); transition-delay: var(--d, 0ms) }
  .svc-pop { transition-property: transform, translate, scale, rotate, opacity; transition-duration: .5s; transition-timing-function: cubic-bezier(.34,1.3,.64,1); transition-delay: var(--d, 0ms) }
  .svc-fade { mask-image: radial-gradient(75% 80% at 50% 45%, #000 45%, transparent 100%) }
  .svc-fade-b { mask-image: linear-gradient(to bottom, #000 55%, transparent) }
  .svc-shimmer { background: linear-gradient(90deg, color-mix(in oklch, var(--ink) 35%, transparent) 0%, var(--ink) 50%, color-mix(in oklch, var(--ink) 35%, transparent) 100%); background-size: 200% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: svc-shine 1.4s linear infinite }
  @keyframes svc-shine { from { background-position: 100% 0 } to { background-position: -100% 0 } }
  @media (prefers-reduced-motion: reduce) { .svc-m, .svc-pop { transition: none !important } .svc-shimmer { animation: none } }
`
const D = (ms: number) => ({ ['--d' as string]: `${ms}ms` }) as React.CSSProperties

/* What we build, at the level of real product marketing (Stripe Atlas): every card holds one real screen, large,
   bleeding off the card's edge, with real numbers and real controls, and one small card floating over it for depth.
   Colour only where it means something: green done, violet waiting, amber planned. */
const WIN = 'rounded-[12px] bg-[var(--leaf)] shadow-[0_0_0_1px_var(--line),0_18px_40px_-26px_rgb(0_0_0/.28)]'
const FLOAT = 'rounded-[12px] bg-[var(--leaf)] shadow-[0_0_0_1px_var(--line),0_28px_50px_-22px_rgb(0_0_0/.32)]'
const BTN = 'inline-flex h-7 shrink-0 items-center gap-1.5 rounded-[7px] px-2.5 text-[11.5px] text-ink-2 shadow-[inset_0_0_0_1px_var(--line)]'
const C_GREEN = '#22a06b'
const C_VIOLET = '#8b8cf7'
const C_AMBER = '#f2b632'
const ICONS: Record<string, string> = {
  check: 'M5 12.5l4.5 4.5L19 7.5',
  x: 'M7 7l10 10M17 7L7 17',
  eye: 'M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12zM12 9.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z',
  back: 'M9 14L4 9l5-5M4 9h10.5a5.5 5.5 0 010 11H11',
  doc: 'M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8zM14 3v5h5M9 13h6M9 17h4',
  search: 'M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-4-4',
  lock: 'M7 11V8a5 5 0 0110 0v3M5.5 11h13v10h-13z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  up: 'M7 14l5-5 5 5',
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6',
}
function Ico({ n, s = 12, className = '' }: { n: string; s?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={s} height={s} className={`shrink-0 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.8] ${className}`} aria-hidden>
      <path d={ICONS[n]} />
    </svg>
  )
}
const Dot = ({ c, sq }: { c: string; sq?: boolean }) => <span className={`size-2 shrink-0 ${sq ? 'rounded-[2px]' : 'rounded-full'}`} style={{ background: c }} />

/* Agent workflows: the run as a good agent product shows it. A timeline of what it did, each step with the real tool
   it used, the step waiting on a person, and the approval floating over the run. Hover approves it: the card turns to
   Refund sent and the last step completes. */
function Tool({ icon, bg }: { icon: { path: string }; bg: string }) {
  return (
    <span className="grid size-[22px] shrink-0 place-items-center rounded-[6px] text-white" style={{ background: bg }}>
      <svg viewBox="0 0 24 24" className="size-3 fill-current" aria-hidden><path d={icon.path} /></svg>
    </span>
  )
}
function ApproveArt() {
  const steps: { icon: { path: string }; bg: string; t: string; sub: ReactNode; ms: string }[] = [
    { icon: siIntercom, bg: '#1f8ded', t: 'Read the ticket', sub: '“I was charged twice for my order”', ms: '0.8s' },
    { icon: siStripe, bg: '#635bff', t: 'Found two charges', sub: <span className="font-mono text-[10px]">ch_3PmX…41 · $48.00 × 2</span>, ms: '1.2s' },
  ]
  return (
    <div aria-hidden className="relative h-[330px] overflow-hidden sm:h-[300px]">
      <div className={`${WIN} absolute inset-x-5 top-6`}>
        <div className="flex items-center gap-2 border-b border-[var(--line)] px-3.5 py-2.5">
          <span className="grid size-5 place-items-center rounded-full bg-[var(--ink)]"><span className="[--ink:var(--leaf)]"><Mark size={8} still /></span></span>
          <span className="whitespace-nowrap text-[12px] text-ink">Refund agent</span>
          <span className="hidden whitespace-nowrap text-[11px] text-ink-3 sm:inline">Run 4821</span>
          <span className="ml-auto grid whitespace-nowrap text-[10.5px]">
            <span className="svc-m col-start-1 row-start-1 rounded-full px-2 py-[2px] group-hover:opacity-0" style={{ background: '#efefff', color: '#5b5ce0' }}>Waiting on you</span>
            <span className="svc-m col-start-1 row-start-1 rounded-full px-2 py-[2px] text-center opacity-0 group-hover:opacity-100" style={{ background: '#e7f6ee', color: C_GREEN }}>Done</span>
          </span>
        </div>
        <div className="relative px-3.5 pb-3 pt-3">
          <span aria-hidden className="absolute bottom-7 left-[25px] top-5 w-px bg-[var(--line)]" />
          {steps.map((s) => (
            <div key={s.t} className="relative flex gap-2.5 pb-3">
              <Tool icon={s.icon} bg={s.bg} />
              <div className="min-w-0 flex-1 pt-[2px]">
                <p className="flex items-center text-[12px] text-ink">
                  {s.t}
                  <span className="ml-auto flex items-center gap-1 text-[10.5px] text-ink-3"><Ico n="check" s={10} className="text-[#22a06b]" />{s.ms}</span>
                </p>
                <p className="mt-0.5 truncate text-[11px] text-ink-3">{s.sub}</p>
              </div>
            </div>
          ))}
          <div className="relative flex gap-2.5">
            <Tool icon={siStripe} bg="#635bff" />
            <div className="min-w-0 flex-1 pt-[2px]">
              <p className="text-[12px] text-ink">Refund $48.00</p>
              <p className="mt-0.5 grid text-[11px]">
                <span className="svc-m col-start-1 row-start-1 group-hover:opacity-0" style={{ color: '#5b5ce0' }}>Needs your approval</span>
                <span className="svc-m col-start-1 row-start-1 opacity-0 group-hover:opacity-100" style={{ color: C_GREEN, ...D(250) }}>Sent to Maya Chen</span>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className={`${FLOAT} absolute bottom-2.5 right-2.5 w-[176px] p-2.5`}>
        <div className="flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-full bg-[#f1e6da] text-[10.5px] text-[#8a5a2b]">MC</span>
          <span className="leading-[1.25]">
            <span className="block text-[12px] text-ink">Maya Chen</span>
            <span className="block text-[10.5px] text-ink-3">Order #1120</span>
          </span>
          <span className="ml-auto text-[13px] tracking-[-0.02em] text-ink">$48.00</span>
        </div>
        <div className="mt-3 grid">
          <span className="svc-m col-start-1 row-start-1 flex gap-1.5 group-hover:opacity-0">
            <span className="inline-flex h-7 flex-1 items-center justify-center rounded-[7px] bg-[var(--ink)] text-[11.5px] text-[var(--leaf)]">Approve</span>
            <span className={`${BTN} flex-1 justify-center`}>Deny</span>
          </span>
          <span className="svc-pop col-start-1 row-start-1 inline-flex h-7 scale-95 items-center justify-center gap-1.5 rounded-[7px] text-[11.5px] opacity-0 group-hover:scale-100 group-hover:opacity-100" style={{ background: '#e7f6ee', color: C_GREEN }}>
            <Ico n="check" s={11} /> Refund sent
          </span>
        </div>
      </div>
    </div>
  )
}

/* Your code: the repo as GitHub shows it, now in the customer's organisation, with the shadcn pieces and the screens
   we built, and the transfer floating over it. */
function RepoArt() {
  const files: [string, string, boolean][] = [
    ['app', 'Agent run, approvals, billing', true],
    ['components/ui', 'Your shadcn theme', true],
    ['components/agent-run.tsx', 'Approve before it acts', false],
    ['tailwind.config.ts', 'Brand colours and type', false],
    ['README.md', 'How to run and extend it', false],
  ]
  return (
    <div aria-hidden className="relative h-[250px] overflow-hidden md:h-auto md:min-h-[240px]">
      <div className={`${WIN} absolute left-6 top-6 w-[calc(100%+20px)] md:left-0`}>
        <div className="flex items-center gap-2 border-b border-[var(--line)] px-4 py-2.5 text-[12px]">
          <svg viewBox="0 0 24 24" className="size-3.5 fill-current text-ink" aria-hidden><path d={siGithub.path} /></svg>
          <span className="text-ink-3">northwind /</span>
          <span className="text-ink">app</span>
          <span className="rounded-full px-1.5 py-[1px] text-[10px] text-ink-3 shadow-[inset_0_0_0_1px_var(--line)]">Private</span>
          <span className="ml-auto mr-6 hidden items-center gap-1 rounded-[6px] px-2 py-0.5 text-[10.5px] text-ink-2 shadow-[inset_0_0_0_1px_var(--line)] sm:flex">main</span>
        </div>
        {files.map(([n, msg, dir]) => (
          <div key={n} className="flex items-center gap-2.5 border-b border-[var(--line)] px-4 py-2 text-[11.5px] last:border-b-0">
            <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 fill-none stroke-current text-ink-3 [stroke-width:1.7]" aria-hidden>
              <path d={dir ? 'M3.5 6.5a1.5 1.5 0 011.5-1.5h4l2 2h8a1.5 1.5 0 011.5 1.5v9a1.5 1.5 0 01-1.5 1.5H5a1.5 1.5 0 01-1.5-1.5z' : ICONS.doc} />
            </svg>
            <span className="w-[150px] shrink-0 truncate text-ink">{n}</span>
            <span className="hidden truncate text-ink-3 sm:inline">{msg}</span>
          </div>
        ))}
      </div>
      <div className={`${FLOAT} absolute bottom-4 right-4 w-[206px] p-3`}>
        <p className="flex items-center gap-1.5 text-[11.5px]" style={{ color: C_GREEN }}><Ico n="check" s={11} />Repository transferred</p>
        <p className="mt-1.5 text-[12.5px] leading-[1.4] text-ink">northwind/app now belongs to your organisation.</p>
      </div>
    </div>
  )
}

/* Onboarding: the setup flow a new customer goes through, from sign up to the first useful run. The steps on the
   left, the current step's settings on the right, and the tools already connected floating over it. Hover turns the
   last setting on and the step completes. */
function Toggle({ on, hover }: { on?: boolean; hover?: boolean }) {
  return (
    <span className={`svc-m relative block h-[18px] w-[30px] shrink-0 rounded-full ${on ? 'bg-[var(--ink)]' : 'bg-[var(--line-strong)]'} ${hover ? 'group-hover:bg-[var(--ink)]' : ''}`}>
      <span className={`svc-m absolute top-[2px] block size-[14px] rounded-full bg-[var(--leaf)] shadow-[0_1px_2px_rgb(0_0_0/.2)] ${on ? 'left-[14px]' : 'left-[2px]'} ${hover ? 'group-hover:translate-x-3' : ''}`} />
    </span>
  )
}
function OnboardArt() {
  const steps: [string, 'done' | 'now' | 'next'][] = [
    ['Create your workspace', 'done'],
    ['Connect Stripe and Intercom', 'done'],
    ['Set your refund rules', 'now'],
    ['Invite your team', 'next'],
  ]
  return (
    <div aria-hidden className="relative h-[300px] overflow-hidden">
      <div className={`${WIN} absolute inset-x-6 top-6 grid overflow-hidden sm:left-8 sm:right-auto sm:w-[calc(100%+20px)] sm:grid-cols-[200px_1fr]`}>
        <div className="hidden border-r border-[var(--line)] p-4 sm:block">
          <p className="flex items-center gap-1.5 text-[12px] text-ink"><span className="size-3.5 rounded-[4px] bg-[var(--ink)]" />Northwind</p>
          <p className="mt-4 text-[10.5px] text-ink-3">Set up, 3 of 4</p>
          <div className="mt-2.5 space-y-1">
            {steps.map(([t, s]) => (
              <div key={t} className={`flex items-center gap-2 rounded-[7px] px-2 py-1.5 text-[11.5px] ${s === 'now' ? 'bg-[var(--faint)] text-ink' : s === 'done' ? 'text-ink-2' : 'text-ink-3'}`}>
                {s === 'done' ? (
                  <span className="grid size-4 shrink-0 place-items-center rounded-full text-white" style={{ background: C_GREEN }}><Ico n="check" s={9} /></span>
                ) : s === 'now' ? (
                  <span className="relative grid size-4 shrink-0 place-items-center">
                    <span className="svc-m absolute inset-0 rounded-full shadow-[inset_0_0_0_1.5px_var(--ink)] group-hover:opacity-0" />
                    <span className="svc-pop absolute inset-0 grid scale-50 place-items-center rounded-full text-white opacity-0 group-hover:scale-100 group-hover:opacity-100" style={{ background: C_GREEN, ...D(300) }}><Ico n="check" s={9} /></span>
                  </span>
                ) : (
                  <span className="size-4 shrink-0 rounded-full shadow-[inset_0_0_0_1.5px_var(--line-strong)]" />
                )}
                <span className="truncate">{t}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="p-5">
          <p className="text-[10.5px] text-ink-3">Step 3 of 4</p>
          <p className="mt-1 text-[18px] tracking-[-0.025em] text-ink">Set your refund rules</p>
          <p className="mt-1 max-w-[280px] text-[11.5px] leading-[1.5] text-ink-3">The agent follows these on every ticket. You can change them any time.</p>
          <div className="mt-4 overflow-hidden rounded-[9px] shadow-[inset_0_0_0_1px_var(--line)] lg:max-w-[300px]">
            <div className="flex items-center gap-3 border-b border-[var(--line)] px-3.5 py-2.5 text-[12px]">
              <span className="text-ink-2">Approve on its own under</span>
              <span className="rounded-[6px] px-2 py-0.5 text-ink shadow-[inset_0_0_0_1px_var(--line-strong)]">$50</span>
              <span className="ml-auto flex"><Toggle on /></span>
            </div>
            <div className="flex items-center gap-3 border-b border-[var(--line)] px-3.5 py-2.5 text-[12px]">
              <span className="text-ink-2">Ask me before anything over $50</span>
              <span className="ml-auto flex"><Toggle on /></span>
            </div>
            <div className="flex items-center gap-3 px-3.5 py-2.5 text-[12px]">
              <span className="text-ink-2">Email the customer when it is sent</span>
              <span className="ml-auto flex"><Toggle hover /></span>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <span className="inline-flex h-7 items-center rounded-[7px] bg-[var(--ink)] px-3 text-[11.5px] text-[var(--leaf)]">Continue</span>
            <span className={BTN}>Back</span>
          </div>
        </div>
      </div>
      <div className={`${FLOAT} absolute right-6 top-[64px] hidden w-[188px] p-3.5 lg:block`}>
        <p className="text-[11.5px] text-ink-3">Connected</p>
        {([[siStripe, '#635bff', 'Stripe', 'acct_1Nw…8Fq'], [siIntercom, '#1f8ded', 'Intercom', 'Northwind inbox']] as const).map(([icon, bg, n, sub]) => (
          <div key={n} className="mt-2.5 flex items-center gap-2.5">
            <Tool icon={icon} bg={bg} />
            <span className="leading-[1.25]">
              <span className="block text-[12px] text-ink">{n}</span>
              <span className="block text-[10.5px] text-ink-3">{sub}</span>
            </span>
            <span className="ml-auto grid size-4 place-items-center rounded-full text-white" style={{ background: C_GREEN }}><Ico n="check" s={9} /></span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* AI chat: the assistant window, the tool it called, and an answer that carries a real table. Hover finishes it. */
function CiteArt() {
  const rows: [string, string, string][] = [
    ['Nov 24', 'Maya Chen', '$48.00'],
    ['Nov 24', 'Leo Park', '$129.00'],
    ['Nov 25', 'Ana Ruiz', '$48.00'],
  ]
  return (
    <div aria-hidden className="relative h-[300px] overflow-hidden">
      <div className={`${WIN} absolute inset-x-5 top-6`}>
        <div className="flex items-center gap-2 border-b border-[var(--line)] px-4 py-2.5 text-[11.5px]">
          <span className="grid size-5 place-items-center rounded-full bg-[var(--ink)]"><span className="[--ink:var(--leaf)]"><Mark size={8} still /></span></span>
          <span className="text-ink">Ask Northwind</span>
          <span className="ml-auto rounded-[5px] px-1.5 py-[1px] text-[10.5px] text-ink-3 shadow-[inset_0_0_0_1px_var(--line)]">Sonnet</span>
        </div>
        <div className="px-4 py-3.5 text-[12px]">
          <div className="flex justify-end"><span className="rounded-[12px] rounded-br-[4px] bg-[var(--faint)] px-3 py-1.5 text-ink">Which refunds went out last week?</span></div>
          <div className="mt-3 flex w-fit items-center gap-1.5 rounded-[7px] px-2 py-1 text-[11px] text-ink-3 shadow-[inset_0_0_0_1px_var(--line)]">
            <Ico n="search" s={11} /> Searched Stripe <span className="text-ink">14 results</span>
          </div>
          <p className="mt-2.5 leading-[1.55] text-ink">Fourteen refunds, <span className="text-ink">$2,310</span> in all. Most were double charges from Tuesday’s checkout bug.</p>
          <div className="mt-3 overflow-hidden rounded-[8px] shadow-[inset_0_0_0_1px_var(--line)]">
            <div className="grid grid-cols-[52px_1fr_auto] gap-2 border-b border-[var(--line)] bg-[var(--faint)] px-3 py-1.5 text-[10.5px] text-ink-3"><span>Date</span><span>Customer</span><span>Amount</span></div>
            {rows.map(([d, c, a], i) => (
              <div key={c} className="svc-m grid grid-cols-[52px_1fr_auto] gap-2 border-b border-[var(--line)] px-3 py-1.5 text-[11.5px] last:border-b-0 group-hover:opacity-100" style={{ opacity: i === 2 ? 0.35 : 1, ...D(i * 80) }}>
                <span className="text-ink-3">{d}</span><span className="text-ink-2">{c}</span><span className="tabular-nums text-ink">{a}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* Dashboards: the balance with its actions, the split of where it came from, and the reason floating on top. */
function WhyArt() {
  const subs = [180, 185, 190, 198, 205, 210, 214, 220, 268, 280, 292, 305]
  const usage = [40, 42, 45, 44, 48, 50, 52, 55, 70, 76, 80, 86]
  const max = 400
  return (
    <div aria-hidden className="relative h-[300px] overflow-hidden">
      <div className={`${WIN} absolute left-5 top-6 w-[calc(100%+24px)] px-4 pb-4 pt-4`}>
        <div className="flex items-start gap-3 pr-8">
          <div>
            <p className="text-[12px] text-ink-3">Revenue, 12 months</p>
            <p className="mt-0.5 text-[22px] tracking-[-0.035em] text-ink">$3,612,480<span className="text-ink-3">.20</span></p>
          </div>
        </div>
        <div className="mt-2 flex gap-3 text-[10.5px] text-ink-3">
          <span className="flex items-center gap-1.5"><Dot c={C_GREEN} sq />Subscriptions</span>
          <span className="flex items-center gap-1.5"><Dot c={C_VIOLET} sq />Usage</span>
        </div>
        <div className="relative mt-3 flex h-[92px] items-end gap-[5px] pr-8">
          {subs.map((s2, i) => (
            <div key={i} className="svc-m relative flex flex-1 origin-bottom scale-y-[.88] flex-col-reverse gap-[2px] group-hover:scale-y-100" style={{ height: `${((s2 + usage[i]) / max) * 100}%`, ...D(i * 25) }}>
              <span className="rounded-[2px]" style={{ height: `${(s2 / (s2 + usage[i])) * 100}%`, background: C_GREEN, opacity: i < 8 ? 0.45 : 1 }} />
              <span className="flex-1 rounded-[2px]" style={{ background: C_VIOLET, opacity: i < 8 ? 0.45 : 1 }} />
              {i === 8 && <span className="absolute -top-3 left-1/2 size-[7px] -translate-x-1/2 rounded-full bg-[var(--ink)] shadow-[0_0_0_2px_var(--leaf)]" />}
            </div>
          ))}
        </div>
        <div className="mt-1.5 flex gap-[5px] pr-8 text-[9.5px] text-ink-3">
          {'JFMAMJJASOND'.split('').map((m, i) => <span key={i} className={`flex-1 text-center ${i === 8 ? 'text-ink' : ''}`}>{m}</span>)}
        </div>
      </div>
      <div className={`${FLOAT} absolute bottom-3 left-3 w-[184px] p-3`}>
        <p className="flex items-center gap-1.5 text-[11.5px] text-ink-3"><Ico n="spark" s={11} />Why it moved in Sept</p>
        <p className="mt-1.5 text-[12.5px] leading-[1.4] text-ink">Europe moved to the new pricing.</p>
        <p className="mt-1 flex items-center text-[11.5px]" style={{ color: C_GREEN }}><Ico n="up" s={10} />$412,000 since</p>
      </div>
    </div>
  )
}

/* Whole MVPs: the project and where every screen stands, and the fixed-price agreement, signed, floating over it. */
function SystemArt() {
  const parts: [string, number, string][] = [
    ['Shipped', 50, C_GREEN],
    ['In review', 25, C_VIOLET],
    ['Planned', 25, C_AMBER],
  ]
  return (
    <div aria-hidden className="relative h-[300px] overflow-hidden">
      <div className={`${WIN} absolute left-5 top-[70px] w-[calc(100%+24px)] px-4 pb-5 pt-4`}>
        <p className="text-[13px] text-ink">Northwind MVP</p>
        <p className="mt-1.5 text-[11.5px] text-ink-3">Launch Jan 12</p>
        <p className="mt-0.5 text-[16px] tracking-[-0.02em] text-ink">6 of 8 screens shipped</p>
        <div className="mt-3 flex h-2.5 gap-[3px] overflow-hidden rounded-full pr-6">
          {parts.map(([n, w, c]) => <span key={n} style={{ width: `${w}%`, background: c }} />)}
        </div>
        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-[11px] text-ink-3">
          {parts.map(([n, , c]) => <span key={n} className="flex items-center gap-1.5"><Dot c={c} sq />{n}</span>)}
        </div>
        <div className="-mx-4 mt-4 border-t border-[var(--line)] pr-8">
          {([['Agent run', 'Shipped Dec 30', C_GREEN], ['Approvals', 'In review', C_VIOLET], ['Usage and billing', 'Planned, Jan 6', C_AMBER]] as const).map(([n, s, c]) => (
            <div key={n} className="flex items-center gap-2.5 border-b border-[var(--line)] px-4 py-2 text-[11.5px] last:border-b-0">
              <Dot c={c} />
              <span className="text-ink-2">{n}</span>
              <span className="ml-auto text-ink-3">{s}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={`${FLOAT} absolute right-3 top-5 w-[150px] px-3.5 pb-2 pt-3 sm:right-4 sm:w-[180px]`}>
        <p className="flex items-center gap-1.5 text-[11.5px]" style={{ color: C_VIOLET }}><Ico n="doc" s={11} />Signed agreement</p>
        <p className="mt-1 text-[17px] tracking-[-0.03em] text-ink">$5,599</p>
        <svg viewBox="0 0 150 34" className="mt-1 h-[30px] w-full overflow-visible">
          <path d="M8 24 C 18 6, 26 4, 24 20 S 34 30, 44 16 S 56 4, 60 18 S 70 26, 80 14 C 88 6, 96 22, 108 16 S 128 10, 140 14" fill="none" stroke="var(--ink)" strokeWidth="1.3" strokeLinecap="round" pathLength={100} className="svc-m [stroke-dasharray:100] [stroke-dashoffset:0]" style={{ transitionProperty: 'stroke-dashoffset' }} />
          <line x1="0" x2="150" y1="31" y2="31" stroke="var(--line-strong)" />
        </svg>
      </div>
    </div>
  )
}

/* Basement's section head: a big left title over a hairline, one short line on the right */
function BigHead({
  title,
  line,
  dark,
}: {
  title: string;
  line: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className={`${WRAP} !max-w-[1240px]`}>
      <div
        className={`grid items-end gap-6 border-b pb-8 md:grid-cols-[1fr_auto] ${dark ? "border-white/10" : "border-[var(--line)]"}`}
      >
        <h2
          className={`text-[clamp(44px,7vw,104px)] font-normal leading-[0.95] tracking-[-0.055em] ${dark ? "text-white" : "text-ink"}`}
        >
          <Rise text={title} />
        </h2>
        <p
          className={`max-w-[320px] text-[15px] leading-[1.55] md:pb-3 ${dark ? "text-white/55" : "text-ink-3"}`}
        >
          {line}
        </p>
      </div>
    </div>
  );
}

/* How we work, at Patch's level. A dark section where every step is a row: on the left a small label, the step as a
   short headline, a link and three quiet facts; on the right a frame of painted colour (a swept band of light over a
   deep ground, brush streaks and grain) with two real screens of that step stacked on it. Each screen sits in a
   frosted bezel. The top one says what happened, the bottom one shows it as data, in the frame's own colours. */
type Tone = { ground: string; band: string; hot: string; a: string; b: string; angle: number; x: string; y: string }
const TONES: Record<string, Tone> = {
  ember: { ground: '#0d2226', band: '#e0762c', hot: '#ffbf7a', a: '#6c7041', b: '#a9c6e8', angle: -32, x: '6%', y: '-14%' },
  teal: { ground: '#081a1f', band: '#3a9e98', hot: '#a9e3d6', a: '#2f6f73', b: '#d39a5c', angle: 26, x: '10%', y: '-20%' },
  moss: { ground: '#12150b', band: '#a3ad4f', hot: '#e2e1a2', a: '#6c7041', b: '#c9b27a', angle: -24, x: '-4%', y: '24%' },
  sand: { ground: '#1d130b', band: '#d49a55', hot: '#f7deb2', a: '#9a6a3a', b: '#7fa3a0', angle: 34, x: '8%', y: '-18%' },
}
/* Long, stretched noise reads as brush strokes once it is blended over the colour */
const STREAKS =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E%3Cfilter id='s'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.003 0.06' numOctaves='3' seed='7'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1.4 -0.5'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23s)'/%3E%3C/svg%3E\")"
function Paint({ t }: { t: Tone }) {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden" style={{ background: t.ground }}>
      <div className="absolute left-1/2 top-1/2 h-[62%] w-[180%] rounded-[50%] blur-[38px]" style={{ background: `linear-gradient(90deg, transparent 4%, ${t.band} 30%, ${t.hot} 52%, ${t.band} 72%, transparent 96%)`, translate: `calc(-50% + ${t.x}) calc(-50% + ${t.y})`, rotate: `${t.angle}deg` }} />
      <div className="absolute left-1/2 top-1/2 h-[14%] w-[120%] rounded-[50%] opacity-70 blur-[18px]" style={{ background: `linear-gradient(90deg, transparent, ${t.hot}, transparent)`, translate: `calc(-50% + ${t.x}) calc(-50% + ${t.y} - 9%)`, rotate: `${t.angle + 4}deg` }} />
      <div className="absolute inset-0 opacity-40 mix-blend-soft-light" style={{ backgroundImage: STREAKS, backgroundSize: '100% 100%', rotate: `${t.angle}deg`, scale: '1.6' }} />
      <div className="absolute inset-0 opacity-[.55] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
      <div className="absolute inset-0 shadow-[inset_0_0_90px_rgb(0_0_0/.35)]" />
    </div>
  )
}
/* The frosted bezel round every screen, then the white screen itself */
function Glass({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[15px] bg-white/[.22] p-[5px] shadow-[inset_0_0_0_1px_rgb(255_255_255/.38),0_24px_50px_-24px_rgb(0_0_0/.7)] backdrop-blur-md ${className}`}>
      <div className="overflow-hidden rounded-[11px] bg-[var(--leaf)]">{children}</div>
    </div>
  )
}
const PILL = 'inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-[2px] text-[11px]'
function Head({ title, line, tag, tagClass, icon }: { title: string; line: string; tag: string; tagClass: string; icon?: ReactNode }) {
  return (
    <div className="flex gap-3 p-4">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--ink)] text-[var(--leaf)]">
        {icon ?? <span className="[--ink:var(--leaf)]"><Mark size={13} still /></span>}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3">
          <span className="truncate text-[14px] tracking-[-0.01em] text-ink">{title}</span>
          <span className={`${PILL} ${tagClass}`}>{tag}</span>
        </div>
        <p className="mt-1 text-[12px] leading-[1.45] text-ink-3">{line}</p>
      </div>
    </div>
  )
}
const CardTitle = ({ children, side }: { children: ReactNode; side?: ReactNode }) => (
  <div className="flex items-center justify-between px-4 pt-3.5 text-[12.5px]">
    <span className="text-ink">{children}</span>
    {side && <span className="text-[11.5px] text-ink-3">{side}</span>}
  </div>
)
const GOOD = 'bg-[#e9f7ee] text-[#1f8a4c]'
const QUIET = 'text-ink-3 shadow-[inset_0_0_0_1px_var(--faint)]'

function CompCall({ t }: { t: Tone }) {
  const notes = ['The hero says what it is, not why it matters', 'Pricing is two clicks deep', 'No product on the first screen']
  const pins = [{ x: '50%', y: '24%' }, { x: '84%', y: '9%' }, { x: '50%', y: '70%' }]
  return (
    <>
      <Glass>
        <Head title="Intro call with Detent Studio" tag="Tue, 10:00" tagClass={QUIET} line="Thirty minutes on video. Bring the site and the date it has to ship." />
      </Glass>
      <Glass>
        <CardTitle side="3 notes">Notes on northwind.ai</CardTitle>
        <div className="grid gap-4 p-4 sm:grid-cols-[1fr_1.1fr]">
          <div className="relative rounded-[8px] p-3 shadow-[inset_0_0_0_1px_var(--faint)]">
            <div className="flex items-center justify-between"><span className="h-[5px] w-8 rounded-full bg-[var(--ink)] opacity-70" /><span className="flex gap-1">{[0, 1, 2].map((i) => <span key={i} className="h-[4px] w-3 rounded-full bg-[var(--faint)]" />)}</span></div>
            <div className="mt-5 space-y-1.5"><span className="block h-[7px] w-[80%] rounded-full bg-[var(--ink)] opacity-75" /><span className="block h-[7px] w-[55%] rounded-full bg-[var(--ink)] opacity-75" /><span className="block h-[4px] w-[65%] rounded-full bg-[var(--faint)]" /></div>
            <span className="mt-3 block h-[14px] w-12 rounded-full bg-[var(--ink)] opacity-75" />
            <div className="mt-4 grid grid-cols-3 gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="h-9 rounded-[4px] bg-[var(--faint)]" />)}</div>
            {pins.map((p, i) => (
              <span key={i} className="absolute grid size-[18px] -translate-x-1/2 place-items-center rounded-full text-[10px] text-white shadow-[0_0_0_3px_var(--leaf)]" style={{ left: p.x, top: p.y, background: t.band }}>{i + 1}</span>
            ))}
          </div>
          <ol className="space-y-3 text-[12px] leading-[1.4] text-ink-2">
            {notes.map((n, i) => (
              <li key={n} className="flex gap-2">
                <span className="mt-px grid size-[16px] shrink-0 place-items-center rounded-full text-[9.5px] text-white" style={{ background: t.band }}>{i + 1}</span>
                {n}
              </li>
            ))}
          </ol>
        </div>
      </Glass>
    </>
  )
}

function CompPlan({ t }: { t: Tone }) {
  const rows: [string, string, string, string][] = [
    ['To start design', '50%', '$2,099.50', 'Paid'],
    ['Screens 1 and 2 ship', '25%', '$1,049.75', 'Next'],
    ['Screens 3 and 4 ship', '25%', '$1,049.75', 'Later'],
  ]
  return (
    <>
      <Glass>
        <Head title="Plan: Northwind product UI" tag="Approved" tagClass={GOOD} icon={<Check size={14} />} line="Four screens in writing, three to four weeks, one fixed price." />
      </Glass>
      <Glass>
        <CardTitle side="$4,199 fixed">Payments</CardTitle>
        <div className="px-4 pt-3">
          <div className="flex h-2.5 gap-[3px] overflow-hidden rounded-full">
            <span className="w-1/2" style={{ background: t.a }} />
            <span className="w-1/4" style={{ background: t.b }} />
            <span className="w-1/4 bg-[var(--faint)]" />
          </div>
        </div>
        <div className="mt-3 border-t border-[var(--faint)]">
          {rows.map(([n, p, v, s], i) => (
            <div key={n} className="grid grid-cols-[1fr_auto_auto] sm:grid-cols-[1fr_38px_78px_52px] items-center gap-2 border-b border-[var(--faint)] px-4 py-2.5 text-[12px] last:border-b-0">
              <span className="flex items-center gap-2 text-ink-2"><span className="size-2 rounded-full" style={{ background: i === 0 ? t.a : i === 1 ? t.b : 'var(--faint)' }} />{n}</span>
              <span className="hidden text-ink-3 sm:block">{p}</span>
              <span className="text-right tabular-nums text-ink">{v}</span>
              <span className={`${PILL} justify-self-end ${i === 0 ? GOOD : QUIET}`}>{s}</span>
            </div>
          ))}
        </div>
      </Glass>
    </>
  )
}

function CompBuild({ t }: { t: Tone }) {
  const rows: [string, number, number, 'done' | 'review' | 'next'][] = [
    ['Onboarding', 0, 1, 'done'],
    ['Approvals', 0.6, 1.8, 'done'],
    ['Agent run', 1.6, 2.9, 'review'],
    ['Usage and billing', 2.8, 4, 'next'],
  ]
  const fill = (k: string) => (k === 'done' ? t.a : k === 'review' ? t.b : 'transparent')
  return (
    <>
      <Glass>
        <Head title="Preview 3 of 4 is ready" tag="In review" tagClass={QUIET} line="/agent-run, built in your repo on northwind / main. Leave your notes on it." />
      </Glass>
      <Glass>
        <CardTitle side="Weeks 2 to 5">Build</CardTitle>
        <div className="px-4 pb-4 pt-3">
          <div className="grid grid-cols-[92px_1fr] text-[10.5px] text-ink-3">
            <span />
            <div className="grid grid-cols-4">{['Wk 2', 'Wk 3', 'Wk 4', 'Wk 5'].map((w) => <span key={w} className="border-l border-[var(--faint)] pl-1.5">{w}</span>)}</div>
          </div>
          <div className="relative mt-1.5">
            <div aria-hidden className="absolute inset-y-0 left-[92px] right-0 grid grid-cols-4">{[0, 1, 2, 3].map((i) => <span key={i} className="border-l border-[var(--faint)]" />)}</div>
            <span aria-hidden className="absolute inset-y-[-4px] w-px" style={{ left: `calc(92px + (100% - 92px) * ${2.4 / 4})`, background: t.band }} />
            {rows.map(([n, a, b, k]) => (
              <div key={n} className="relative grid h-8 grid-cols-[92px_1fr] items-center text-[11.5px]">
                <span className="truncate text-ink-2">{n}</span>
                <div className="relative h-full">
                  <span className={`absolute top-1/2 h-[14px] -translate-y-1/2 rounded-[4px] ${k === 'next' ? 'shadow-[inset_0_0_0_1px_var(--line-strong)]' : ''}`} style={{ left: `${(a / 4) * 100}%`, width: `${((b - a) / 4) * 100}%`, background: fill(k), backgroundImage: k === 'next' ? 'repeating-linear-gradient(135deg, var(--faint) 0 3px, transparent 3px 6px)' : undefined }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex gap-4 border-t border-[var(--faint)] pt-3 text-[11px] text-ink-3">
            {[['Shipped', t.a], ['In review', t.b], ['Next', 'var(--faint)']].map(([l, c]) => (
              <span key={l} className="flex items-center gap-1.5"><span className="size-2 rounded-[2px]" style={{ background: c }} />{l}</span>
            ))}
            <span className="ml-auto flex items-center gap-1.5"><span className="h-2.5 w-px" style={{ background: t.band }} />Today</span>
          </div>
        </div>
      </Glass>
    </>
  )
}

function CompShip({ t }: { t: Tone }) {
  const mids = ['Preview', 'Checks', 'Domain']
  const checks = ['Every screen, desktop and phone', 'Keyboard and screen reader', 'Repo moved to your GitHub']
  return (
    <>
      <Glass>
        <Head title="northwind.ai is live" tag="Live" tagClass={GOOD} line="Your domain, your repo, your code. Handoff call with your team on Friday." />
      </Glass>
      <Glass>
        <CardTitle side="main">Launch</CardTitle>
        <div className="relative mx-4 mt-3 h-[112px]">
          <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {[18, 50, 82].map((y) => (
              <g key={y} fill="none" strokeWidth="1">
                <path d={`M18 50 C 28 50, 27 ${y}, 37 ${y}`} stroke="var(--line-strong)" vectorEffect="non-scaling-stroke" />
                <path d={`M63 ${y} C 72 ${y}, 72 50, 80 50`} stroke={t.band} strokeOpacity=".7" vectorEffect="non-scaling-stroke" />
              </g>
            ))}
          </svg>
          {[18, 50, 82].flatMap((y) => [37, 63].map((x) => (
            <span key={`${x}-${y}`} aria-hidden className="absolute size-[5px] -translate-1/2 rounded-full shadow-[0_0_0_2px_var(--leaf)]" style={{ left: `${x}%`, top: `${y}%`, background: x === 37 ? 'var(--line-strong)' : t.band }} />
          )))}
          <span className="absolute left-0 top-1/2 flex w-[18%] -translate-y-1/2 items-center justify-center gap-1.5 rounded-[8px] bg-[var(--ink)] py-1.5 text-[11px] whitespace-nowrap text-[var(--leaf)]">
            <span className="sm:hidden">Repo</span>
            <span className="hidden sm:inline">Your repo</span>
          </span>
          {mids.map((m, i) => (
            <span key={m} className="absolute left-1/2 flex h-[24px] min-w-[26%] -translate-x-1/2 justify-center -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-[7px] bg-[var(--leaf)] px-2 text-[11px] text-ink-2 shadow-[0_0_0_1px_var(--line),0_1px_2px_rgb(0_0_0/.06)]" style={{ top: `${18 + i * 32}%` }}>
              <span className="grid size-3.5 shrink-0 place-items-center rounded-full text-white" style={{ background: t.a }}><Check size={8} /></span>
              {m}
            </span>
          ))}
          <span className="absolute right-0 top-1/2 flex w-[20%] -translate-y-1/2 flex-col items-center gap-1 rounded-[12px] bg-[var(--ink)] py-3 text-[var(--leaf)]">
            <span className="flex items-center gap-1.5 text-[12px]">
              <span className="relative flex size-1.5"><span className="absolute inset-0 animate-ping rounded-full bg-[#34c26b] opacity-60 motion-reduce:animate-none" /><span className="size-1.5 rounded-full bg-[#34c26b]" /></span>
              Live
            </span>
            <span className="hidden text-[9.5px] opacity-55 sm:block">northwind.ai</span>
          </span>
        </div>
        <div className="mt-3 border-t border-[var(--faint)]">
          {checks.map((c) => (
            <div key={c} className="flex items-center justify-between border-b border-[var(--faint)] px-4 py-2 text-[12px] last:border-b-0">
              <span className="text-ink-2">{c}</span>
              <span className={`${PILL} ${GOOD}`}><Check size={9} /> Done</span>
            </div>
          ))}
        </div>
      </Glass>
    </>
  )
}

const WORK_STEPS: { when: string; title: string; link: string; facts: string[]; tone: string; comp: (p: { t: Tone }) => ReactNode }[] = [
  { when: 'Day 1', title: 'Book a call and get honest notes on your site', link: 'Book a call', facts: ['Thirty minutes on video', 'Notes on your current site', 'A date it has to ship'], tone: 'ember', comp: CompCall },
  { when: 'Week 1', title: 'Agree a fixed plan before anything starts', link: 'See pricing', facts: ['Every screen in writing', 'One fixed price', '50% to start design'], tone: 'teal', comp: CompPlan },
  { when: 'Weeks 2 to 5', title: 'Watch your product get built, screen by screen', link: 'See the work', facts: ['A preview for every screen', 'Code in your repo from day one', 'Revision rounds set in the plan'], tone: 'moss', comp: CompBuild },
  { when: 'Launch', title: 'Ship it live, and keep every line of code', link: 'Book a call', facts: ['Live on your domain', 'Checked on every screen', 'A handoff call for your team'], tone: 'sand', comp: CompShip },
]
function HowWeWork() {
  const href = (l: string) => (l === 'See pricing' ? '#studio-pricing' : l === 'See the work' ? '#work' : BOOK)
  return (
    <section className="py-20 text-ink sm:py-28">
      <style>{'.hw-light { --faint: color-mix(in oklch, var(--ink) 8%, transparent); --studio-hi: rgb(255 255 255 / .7) }'}</style>
      <div className={`${WRAP} !max-w-[1240px]`}>
        <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] text-ink-3 shadow-[inset_0_0_0_1px_var(--line-strong)]">How we work</span>
        <h2 className="mt-5 max-w-[620px] text-[clamp(30px,3.6vw,46px)] font-normal leading-[1.08] tracking-[-0.04em] text-ink">
          From the first call to a live product. <span className="text-ink-3">The person who designs it builds it.</span>
        </h2>
        <div className="mt-16 divide-y divide-[var(--line)] sm:mt-20">
          {WORK_STEPS.map((s) => {
            const Comp = s.comp
            const t = TONES[s.tone]
            const ext = href(s.link) === BOOK
            return (
              <div key={s.title} className="group grid items-center gap-10 py-14 first:pt-0 last:pb-0 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-16">
                <div>
                  <span className="inline-flex rounded-full px-2.5 py-1 text-[12px] text-ink-3 shadow-[inset_0_0_0_1px_var(--line-strong)]">{s.when}</span>
                  <p className="mt-5 max-w-[380px] text-[clamp(24px,2.4vw,32px)] leading-[1.12] tracking-[-0.03em] text-ink">{s.title}</p>
                  <a href={href(s.link)} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="mt-6 inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-[12.5px] text-ink-2 shadow-[inset_0_0_0_1px_var(--line-strong)] transition-colors hover:bg-[var(--line)] hover:text-ink">
                    {s.link}
                    <ArrowRight size={11} />
                  </a>
                  <ul className="mt-12 space-y-5">
                    {s.facts.map((f, i) => (
                      <li key={f} className="text-[15px] text-ink" style={{ opacity: 0.85 - i * 0.24 }}>{f}</li>
                    ))}
                  </ul>
                </div>
                <div className="relative overflow-hidden rounded-[12px] lg:min-h-[560px]">
                  <Paint t={t} />
                  <div data-theme="light" className="hw-light relative flex h-full flex-col justify-center gap-3 p-3 sm:p-10 lg:min-h-[560px]">
                    <Comp t={t} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* A small pill that floats at the bottom once you are past the hero */
function Float() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const read = () =>
      setOn(
        window.scrollY > 700 &&
          window.innerHeight + window.scrollY <
            document.body.scrollHeight - 500,
      );
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, []);
  return (
    <div
      className={`fixed bottom-5 left-1/2 z-40 -translate-x-1/2 transition-[opacity,transform] duration-300 [transition-timing-function:cubic-bezier(0.2,0,0,1)] ${on ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
    >
      <div className="flex items-center gap-1 whitespace-nowrap rounded-full bg-[color-mix(in_oklch,var(--ink)_88%,transparent)] p-1 pl-4 text-[14px] text-surface shadow-[0_10px_30px_-10px_rgb(0_0_0/.4)] backdrop-blur">
        <span className="pr-2">Detent Studio</span>
        <a
          href={BOOK}
          target="_blank"
          rel="noopener noreferrer"
          className="ring-focus inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--surface)] px-4 text-ink transition-transform duration-150 active:scale-[0.97]"
        >
          Book a call
          <ArrowRight size={13} />
        </a>
      </div>
    </div>
  );
}

/* 5. Pricing: two ways to work together, priced after a call */
const PACKAGES = [
  {
    name: "Landing page",
    price: "$2,099",
    list: "$2,999",
    time: "2 weeks",
    line: "The page that sells your product, designed and built end to end.",
    gets: [
      "Positioning and copy, with you",
      "Custom design in your brand, desktop and phone",
      "Built in Next.js and Tailwind, live on your domain",
      "Dark and light mode, motion worked out",
      "Two revision rounds",
    ],
  },
  {
    name: "Product UI",
    price: "$4,199",
    list: "$5,999",
    time: "3–4 weeks",
    line: "The screens inside your AI app, with every state worked out.",
    gets: [
      "AI chat, agent runs, approvals, onboarding",
      "Dashboards and charts on your real data",
      "React components in your codebase",
      "Loading, empty and error states done",
      "Three revision rounds",
    ],
    lit: true,
  },
  {
    name: "Landing + product",
    price: "$5,599",
    list: "$7,999",
    time: "5–6 weeks",
    line: "The landing page and the core app screens, as one system.",
    gets: [
      "Everything in both packages",
      "One type, colour and component set",
      "Connected to your existing API",
      "Three revision rounds",
      "Two weeks of support after launch",
    ],
  },
];
function Pricing() {
  return (
    <section id="studio-pricing" className={`${SECTION} scroll-mt-24`}>
      <BigHead
        title="Pricing"
        line={
          <>
            A fixed price, agreed first. 50% to start, the rest as screens ship.
          </>
        }
      />
      <div className={`${WRAP} !max-w-[1240px]`}>
        <ul className="mt-10 grid border-l border-t border-[var(--line)] lg:grid-cols-3">
          {PACKAGES.map((p) => (
            <li
              key={p.name}
              data-theme={p.lit ? "dark" : undefined}
              className={`flex flex-col border-b border-r border-[var(--line)] p-7 sm:p-8 ${p.lit ? "bg-[#0b0b0b] text-white" : ""}`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-[15px] text-ink">{p.name}</p>
                <p className="text-[13px] text-ink-3">{p.time}</p>
              </div>
              <p className="mt-10 flex items-baseline gap-2 text-[13px] text-ink-3">
                Founding price, from
                <span className="line-through decoration-[color-mix(in_oklch,var(--ink)_40%,transparent)]">{p.list}</span>
              </p>
              <p className="text-[clamp(44px,4.6vw,64px)] leading-none tracking-[-0.055em] text-ink">
                {p.price}
              </p>
              <p className="mt-5 max-w-[320px] text-[14.5px] leading-[1.55] text-ink-3">
                {p.line}
              </p>
              <ul className="mt-8 grid gap-2.5 border-t border-[var(--line)] pt-6 text-[14px] text-ink-2">
                {p.gets.map((g) => (
                  <li key={g} className="flex items-start gap-2.5">
                    <span className="mt-[3px] text-ink">
                      <Check size={14} strokeWidth={2.4} />
                    </span>
                    {g}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-10">
                <a
                  href={BOOK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    p.lit
                      ? "ring-focus inline-flex h-[42px] items-center gap-1.5 rounded-full bg-white px-5 text-[14px] text-black transition-transform duration-150 active:scale-[0.97]"
                      : PILL_SOFT
                  }
                >
                  Book a 30-min call
                  <ArrowRight size={13} />
                </a>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[13px] text-ink-3">
          Founding prices are for our first three projects, in exchange for a
          case study and a testimonial. After that, list prices apply.{" "}
          {LIMIT}. The final price is in the written plan, before you pay
          anything.
        </p>
      </div>
    </section>
  );
}

/* Book, the way Cal.com sells booking: a black close with a picture inside the headline, then the real calendar
   in a browser window */
function Book() {
  const theme = useTheme();
  return (
    <section
      id="book"
      className={`${SECTION} scroll-mt-24 px-5 text-center text-ink`}
    >
      <h2 className="mx-auto max-w-[980px] text-[clamp(38px,6vw,88px)] font-normal leading-[1.02] tracking-[-0.05em]">
        Find
        <Chip
          className="w-[1.6em]"
          style={{
            background:
              "radial-gradient(80% 120% at 0% 100%, #ff5c8a, transparent 60%), radial-gradient(80% 120% at 100% 0%, #3d5cff, transparent 60%), #160a33",
          }}
        >
          <span />
        </Chip>
        thirty minutes
        <br />
        to talk
        <Chip className="gap-[0.25em] bg-[var(--surface)] px-[0.3em] text-[0.22em] tracking-[-0.01em] max-sm:text-[11px] text-ink-2 shadow-[0_0_0_1px_var(--line)]">
          <span className="text-ink">Intro call</span> 30m{" "}
          <span className="text-[#1f8a4c] dark:text-[#4ade80]">Booked</span>
        </Chip>
        it through.
      </h2>
      <p className="mx-auto mt-6 max-w-[440px] text-[16px] leading-[1.6] text-ink-3">
        Send your current site, I’ll bring notes. {LIMIT}, so pick a time while
        there is one.
      </p>
      <div className="mx-auto mt-14 max-w-[1080px] overflow-hidden rounded-[16px] bg-[var(--surface)] text-left shadow-[0_0_0_1px_var(--line),0_40px_100px_-40px_rgb(0_0_0/.35)]">
        <div className="relative flex h-10 items-center gap-1.5 border-b border-[var(--line)] px-4">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2.5 rounded-full bg-[var(--line-strong)]" />
          ))}
          <span className="absolute left-1/2 -translate-x-1/2 rounded-[6px] bg-[var(--line)] px-3 py-0.5 text-[12px] text-ink-3">
            cal.com/deep-builds
          </span>
        </div>
        <iframe
          title="Book a call with Detent Studio"
          src={`${BOOK}/30min?embed=true&layout=month_view&theme=${theme}`}
          className="h-[600px] w-full bg-[var(--surface)]"
          loading="lazy"
        />
      </div>
      <p className="mt-6 text-[13px] text-ink-3">
        Rather write?{" "}
        <a
          href={`mailto:${CONTACT}`}
          className="text-ink-2 underline decoration-[var(--line-strong)] underline-offset-4 hover:text-ink"
        >
          {CONTACT}
        </a>{" "}
        or{" "}
        <a
          href="https://x.com/next_gendev"
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink-2 underline decoration-[var(--line-strong)] underline-offset-4 hover:text-ink"
        >
          X
        </a>
        .
      </p>
    </section>
  );
}

/* 6. Questions, the way the home sets them */
const FAQ: [string, string][] = [
  [
    "What is the founding price?",
    "Our first three projects get about 30% off the list price, in exchange for a case study and a testimonial once you are happy with the work. It applies to that project only. After the first three, list prices apply.",
  ],
  [
    "How many revisions do I get?",
    "Two rounds for a landing page, three for product UI or landing plus product, across the whole project. A round is one full list of notes on a preview, sent together, and we work it all in before the next one. Extra rounds, a new direction, new pages or new features are priced first, in writing, and they move the date. After launch, changes are new work, quoted or hourly.",
  ],
  [
    "Is this a Detent template with my logo on it?",
    "No. It is designed from scratch around your product and brand. Where a Detent piece fits it can be a starting point, but what you get looks like you.",
  ],
  [
    "Who owns the code?",
    "You do. It lands in your repository as source, with nothing to renew.",
  ],
  [
    "What do you build in?",
    "React, Next.js and Tailwind CSS. If your app runs on something else, say so on the call.",
  ],
  [
    "How does paying work?",
    "50% when we start, and the rest in parts as screens ship. The exact split is in the written plan, before you pay anything. If you change your mind before work starts, you get it all back. Once design starts, payments are not refundable.",
  ],
  [
    "Can my engineers keep building on it?",
    "Yes. It is plain React and Tailwind in your repo, set up the way Detent components are, so your team can extend it.",
  ],
  [
    "What is not included?",
    "Backend and infrastructure work, ongoing retainers and copy for pages outside the scope. Say so on the call and we price it in.",
  ],
  [
    "How many projects do you take?",
    "Two builds a month, so each one gets real attention. If both are taken, you get a start date.",
  ],
];
function Questions() {
  return (
    <section
      className={`${SECTION} ${WRAP} !max-w-[1180px] !max-w-[1240px] grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]`}
    >
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="text-[clamp(44px,7vw,104px)] font-normal leading-[0.95] tracking-[-0.055em] text-ink">
          <Rise text="Questions" />
        </h2>
        <p className="mt-5 max-w-[300px] text-[15px] leading-[1.55] text-ink-3">
          The ones founders ask before the call. Anything else, ask on it.
        </p>
      </div>
      <div>
        {FAQ.map(([q, a]) => (
          <details
            key={q}
            className="group/q shadow-[inset_0_1px_0_var(--line)] last:shadow-[inset_0_1px_0_var(--line),inset_0_-1px_0_var(--line)]"
          >
            <summary className="ring-focus flex cursor-pointer list-none items-center justify-between gap-6 rounded-[6px] py-5 text-[16px] tracking-[-0.01em] text-ink [&::-webkit-details-marker]:hidden">
              {q}
              <span
                aria-hidden
                className="relative size-3.5 shrink-0 text-ink-3"
              >
                <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 rounded-full bg-current" />
                <span className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 rounded-full bg-current transition-transform duration-200 group-open/q:scale-y-0" />
              </span>
            </summary>
            <p className="max-w-[620px] pb-6 text-[15px] leading-[1.6] text-ink-3">
              {a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

const Sheet = ({ children }: { children: ReactNode }) => (
  <div className="mt-3">
    <Leaf>{children}</Leaf>
  </div>
);

/* Kind words, in the same quiet cards as the services: one customer quote set large, the public numbers, a longer
   note from a studio, and the short ones running in two rows that stop when you hover. Every line is feedback on
   Detent UI, and every short one links to where it was posted. */
const SHORT = ['mihir', 'ana', 'joshua', 'karan', 'terry', 'alex'] as const
function QuotePill({ id }: { id: (typeof SHORT)[number] }) {
  const v = voice(id)
  const body = (
    <>
      <Face v={v} size={28} />
      <span className="text-[13.5px] text-ink">{v.short ?? v.text}</span>
      <span className="whitespace-nowrap text-[12px] text-ink-3">{v.name}</span>
    </>
  )
  const cls = `flex shrink-0 items-center gap-2.5 rounded-full bg-[var(--leaf)] py-1.5 pl-1.5 pr-4 shadow-[0_0_0_1px_var(--faint),0_8px_18px_-12px_rgb(0_0_0/.3)] transition-[translate] duration-300 hover:-translate-y-0.5`
  return v.href ? (
    <a href={v.href} target="_blank" rel="noopener noreferrer" className={cls}>
      {body}
    </a>
  ) : (
    <span className={cls}>{body}</span>
  )
}
function KindWords() {
  const josh = voice('josh')
  const tyler = voice('tyler')
  const adeline = voice('adeline')
  const card = 'svc-edge relative overflow-hidden rounded-[20px]'
  const row = (ids: readonly (typeof SHORT)[number][], rev?: boolean) => (
    <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className={`kw-row flex w-max gap-2.5 py-1.5 pr-2.5 ${rev ? 'kw-rev' : ''}`}>
        {[...ids, ...ids].map((id, i) => (
          <QuotePill key={`${id}${i}`} id={id} />
        ))}
      </div>
    </div>
  )
  return (
    <section className={SECTION}>
      <style>{SVC_CSS + '.kw-row { animation: kw 48s linear infinite } .kw-rev { animation-direction: reverse; animation-duration: 56s } .kw-wall:hover .kw-row { animation-play-state: paused } @keyframes kw { to { transform: translateX(-50%) } } @media (prefers-reduced-motion: reduce) { .kw-row { animation: none } }'}</style>
      <BigHead title="Kind words" line="What builders say about Detent UI, the work you would be hiring." />
      <div className={`${WRAP} !max-w-[1240px] mt-10 grid gap-4 md:grid-cols-2`}>
        {[josh, tyler].map((v) => (
          <figure key={v.id} className={`${card} flex flex-col justify-between p-8 md:p-10`}>
            <span className="w-fit rounded-full px-2.5 py-1 text-[12px] text-ink-3 shadow-[inset_0_0_0_1px_var(--faint)]">Pro customer</span>
            <blockquote className="mt-10 max-w-[520px] text-[clamp(22px,2.2vw,30px)] leading-[1.22] tracking-[-0.035em] text-ink">“{v.text}”</blockquote>
            <figcaption className="mt-10 flex items-center gap-3">
              <Face v={v} size={40} />
              <span className="leading-[1.3]">
                <span className="block text-[14.5px] text-ink">{v.name}</span>
                <span className="block text-[13px] text-ink-3">{(v.role ?? '').replace(/^Pro customer,\s*/, '')}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className={`${WRAP} !max-w-[1240px] mt-4 grid gap-4 md:grid-cols-3`}>
        <figure className={`${card} flex flex-col justify-between p-7`}>
          <blockquote className="text-[15px] leading-[1.6] text-ink-2">“{adeline.short}”</blockquote>
          <figcaption className="mt-8 flex items-center gap-3">
            <Face v={adeline} size={36} />
            <span className="leading-[1.3]">
              <span className="block text-[14px] text-ink">{adeline.name}</span>
              <span className="block text-[12.5px] text-ink-3">{adeline.role}</span>
            </span>
          </figcaption>
        </figure>
        <div className={`${card} kw-wall flex flex-col justify-center gap-1 py-7 md:col-span-2`}>
          <p className="px-7 pb-3 text-[13px] text-ink-3">From X, on Detent UI</p>
          {row(SHORT.slice(0, 3).concat(SHORT.slice(3, 4)))}
          {row(SHORT.slice(3).concat(SHORT.slice(0, 1)), true)}
        </div>
      </div>
      <div className={`${WRAP} !max-w-[1240px] mt-4`}>
        <ul className={`${card} grid sm:grid-cols-3`}>
          {PROOF.map(([n, l], i) => (
            <li key={l} className={`px-7 py-6 ${i ? 'border-[var(--faint)] max-sm:border-t sm:border-l' : ''}`}>
              <p className="text-[34px] leading-none tracking-[-0.05em] text-ink">{n}</p>
              <p className="mt-2 text-[13px] text-ink-3">{l}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* The public numbers behind Detent, set over the quotes as Basement sets its grid */
const PROOF: [string, string][] = [
  ['61', 'Components, blocks and templates shipped'],
  ['1,000+', 'Bookmarks on one block, on X'],
  ['#8', 'Featured in Shadcn Weekly'],
]

/* The page follows the theme. In dark mode it is black end to end: header, every sheet and the footer sit on one
   black ground. Pages wrap SitePage in .studio-page and render this style. */
export const STUDIO_BLACK =
  'html[data-theme="dark"], html[data-theme="dark"] body { background: #000 } [data-theme="dark"] .studio-page { --bg: #000; --ground: #000; --leaf: #000; --leaf-edge: none }'

export function Studio() {
  return (
    <div className="studio pb-3 pt-3" style={{ background: "var(--ground)" }}>
      <style>
        {
          '.studio { --studio-hi: rgb(255 255 255 / 0.7) } [data-theme="dark"] .studio, .studio [data-theme="dark"] { --studio-hi: rgb(255 255 255 / 0.06); --ground: #000; --leaf: #000; --leaf-edge: none; --surface: #111; --mount: #161616; --paper: #0b0b0b; --line: rgb(255 255 255 / 0.08) }'
        }
      </style>
      <div className="px-2.5 sm:px-5">
        <div className="mx-auto max-w-[1440px] overflow-hidden rounded-[26px] bg-black sm:rounded-[36px]">
          <Hero />
        </div>
      </div>
      <Sheet>
        <HowWeWork />
      </Sheet>
      <Sheet>
        <Work />
      </Sheet>
      <Sheet>
        <Services />
      </Sheet>
      <Sheet>
        <Ecosystem />
      </Sheet>
      <Sheet>
        <KindWords />
      </Sheet>
      <Sheet>
        <Pricing />
      </Sheet>
      <Sheet>
        <Questions />
      </Sheet>
      <Sheet>
        <Book />
      </Sheet>
      <Float />
    </div>
  );
}
