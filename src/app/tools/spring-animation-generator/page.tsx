import type { Metadata } from "next";
import Link from "next/link";
import { SitePage } from "@/site/sheets";
import { JsonLd, crumbs, page, url } from "@/site/seo";
import { SpringTool } from "@/site/tools/spring/SpringTool";
import { EaseRace, PresetGrid, SpringMark } from "@/site/tools/spring/Visuals";
import { DocsNav } from "@/site/tools/spring/DocsNav";
import { buttonLook } from "@/ui/look";
import type { ReactNode } from "react";

const PATH = "/tools/spring-animation-generator";
const TITLE = "Spring Animation Generator for Motion, CSS and SwiftUI";
const DESCRIPTION =
  "Tune a spring by feel or physics, see it on a real sheet, toggle and toast, then copy it for Motion, CSS linear(), Tailwind or SwiftUI. Free.";

export const metadata: Metadata = page({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  absolute: true,
});

const FAQ: [string, string][] = [
  [
    "What is a spring animation?",
    "A spring animation moves an element the way a weight on a spring moves: it accelerates towards its target, can overshoot, and settles. Instead of a fixed duration and an easing curve, it is described by stiffness, damping and mass, so it reacts to where the element already is and how fast it is moving.",
  ],
  [
    "Spring or easing curve: which should I use?",
    "Use a spring for anything the user moves or that answers their input: sheets, drawers, toggles, drag and drop, layout changes. It can be interrupted midway and keeps its momentum. Use an easing curve for fixed, decorative timing, like a fade or a progress bar, where the duration must be exact.",
  ],
  [
    "How do I make a spring animation in CSS?",
    "CSS has no spring timing function, but linear() can trace one. This generator samples the spring and writes it as a linear() easing, with the duration it takes to settle. It plays the same curve every time, so it cannot carry the velocity of an interrupted animation the way a JavaScript spring can.",
  ],
  [
    "What do stiffness, damping and mass do?",
    "Stiffness is how hard the spring pulls: higher is faster. Damping is the friction that slows it: lower bounces more, higher creeps in without overshoot. Mass is the weight on the spring: heavier is slower and carries more momentum. The damping ratio, damping divided by 2√(stiffness × mass), tells you whether it bounces (under 1) or not (1 or more).",
  ],
  [
    "How do duration and bounce turn into stiffness and damping?",
    "Duration here is the time of one undamped swing, the way SwiftUI describes a spring as its response. Stiffness = (2π ÷ duration)² × mass, and damping = 4π × (1 − bounce) × mass ÷ duration. A bounce of 0 is critically damped: the fastest spring that never overshoots.",
  ],
  [
    "Can I use these springs in Framer Motion?",
    'Yes. Framer Motion is now called Motion, and the Motion tab gives a transition with type "spring" and the exact stiffness, damping and mass. Paste it into any motion component’s transition prop.',
  ],
];

const graph = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Spring animation generator",
      url: url(PATH),
      description: DESCRIPTION,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@id": `${url()}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
    crumbs([["Spring animation generator", PATH]]),
  ],
});

const A =
  "ring-focus rounded-[4px] text-ink underline decoration-[var(--line-strong)] underline-offset-[4px] transition-colors duration-150 hover:decoration-ink";
const C =
  "rounded-[4px] bg-[color-mix(in_oklch,var(--ink)_5%,transparent)] px-1 py-px font-mono text-[0.88em] text-ink";

/* A guide section: number, title, the copy at reading size, then its figure across the column. */
function Section({
  id,
  kicker,
  title,
  line,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  line: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className="scroll-mt-28 pb-20 last:pb-0 sm:pb-28"
    >
      <p className="tnum f-type-12 text-ink-3">{kicker}</p>
      <h2
        id={`${id}-h`}
        className="mt-2 text-balance text-[clamp(24px,2.4vw,30px)] font-normal leading-[1.15] tracking-[-0.04em] text-ink"
      >
        {title}
      </h2>
      <div className="mt-4 max-w-[620px] space-y-4 text-[15px] leading-[1.7] tracking-[-0.01em] text-ink-2">
        {line}
      </div>
      {children && <div className="mt-8">{children}</div>}
    </section>
  );
}

/* A figure in the guide: a labelled frame, the same chrome as the generator's own panels. */
function Figure({
  label,
  meta,
  caption,
  children,
}: {
  label: string;
  meta?: string;
  caption?: ReactNode;
  children: ReactNode;
}) {
  return (
    <figure className="overflow-hidden rounded-[12px] border border-line bg-surface shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div className="flex h-10 items-center justify-between gap-3 border-b border-line px-4">
        <span className="f-type-12 text-ink-2">{label}</span>
        {meta && <span className="tnum f-type-12 text-ink-3">{meta}</span>}
      </div>
      {children}
      {caption && (
        <figcaption className="border-t border-line px-4 py-3 f-type-12 leading-[1.6] text-ink-3">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

const DOCS = [
  { id: "spring-vs-easing", title: "Springs vs easing curves" },
  { id: "presets", title: "The seven Detent springs" },
  { id: "feel-vs-physics", title: "Feel vs physics" },
  { id: "css-linear", title: "Springs in CSS" },
  { id: "faq", title: "Questions" },
];

const FORMULAS: [string, string, string][] = [
  [
    "Stiffness",
    "k = (2π ÷ duration)² × mass",
    "How hard it pulls. Higher is faster.",
  ],
  [
    "Damping",
    "c = 4π × (1 − bounce) × mass ÷ duration",
    "The friction. Lower bounces more.",
  ],
  [
    "Damping ratio",
    "ζ = c ÷ 2√(k × mass)",
    "Under 1 bounces, 1 lands clean, over 1 creeps.",
  ],
  ["Overshoot", "e^(−ζπ ÷ √(1 − ζ²))", "How far past the target it swings."],
];

const SHORTCUTS: [string, string][] = [
  ["Drag the curve", "shape it"],
  ["Drag a blue number", "tune it in the code"],
  ["← →", "duration"],
  ["↑ ↓", "bounce"],
  ["Shift", "bigger steps"],
];

export default function SpringGenerator() {
  return (
    <SitePage>
      <JsonLd data={graph()} />
      <div className="mx-auto max-w-[1280px] px-4 pb-32 pt-28 sm:px-8 sm:pt-32">
        <header className="grid items-end gap-6 pb-10 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <div className="flex items-center gap-3">
              <SpringMark />
              <span className="f-type-12 text-ink-3">Free tool by Detent</span>
            </div>
            <h1 className="mt-5 text-balance text-[clamp(34px,4.6vw,60px)] font-normal leading-[1.02] tracking-[-0.05em] text-ink">
              Spring animation generator
              <br />
              <span className="text-quiet">Feel it, throw it, copy it.</span>
            </h1>
          </div>
          <p className="max-w-[360px] text-[15px] leading-[1.6] tracking-[-0.01em] text-ink-3 lg:pb-2">
            Tune a spring on a real sheet, toggle, toast and card. Then copy it
            for Motion, CSS, Tailwind, SwiftUI or the Web Animations API.
          </p>
        </header>

        <div id="generator" className="scroll-mt-24">
          <SpringTool />
          <ul
            className="mt-3 flex flex-wrap gap-x-5 gap-y-1 px-1"
            aria-label="Shortcuts"
          >
            {SHORTCUTS.map(([k, v], i) => (
              <li
                key={k}
                // The key hints mean nothing on a phone, so only the two drag hints show there.
                className={`items-center gap-1.5 f-type-12 text-ink-3 ${i < 2 ? "flex" : "hidden sm:flex"}`}
              >
                <span className="text-ink-2">{k}</span>
                {v}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-28 grid gap-10 border-t border-line pt-16 sm:mt-36 sm:pt-24 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-20">
          <aside className="hidden lg:block">
            <DocsNav items={DOCS} />
          </aside>
          <div className="min-w-0 max-w-[860px]">
            <Section
              id="spring-vs-easing"
              kicker="01"
              title="Springs vs easing curves"
              line={
                <>
                  <p>
                    An easing curve fixes a duration and a shape. A spring is a
                    small physics simulation: it pulls towards the target and
                    settles when it gets there, so it arrives with weight
                    instead of simply stopping.
                  </p>
                  <p>
                    Use a spring for anything that answers the user: sheets,
                    toggles, drags, layout changes. It can be interrupted midway
                    and keeps its momentum. Keep easing curves for fades and
                    progress, where the timing must be exact.
                  </p>
                </>
              }
            >
              <Figure
                label="Spring and easing curve"
                meta="Live"
                caption="The same distance, played on a loop. Watch how each one arrives."
              >
                <EaseRace />
              </Figure>
            </Section>

            <Section
              id="presets"
              kicker="02"
              title="The seven Detent springs"
              line={
                <>
                  <p>
                    The springs Detent&rsquo;s own components use, read from the
                    same file. Seven are enough for a whole product. Open any of
                    them in the generator.
                  </p>
                  <p>
                    See them at work in{" "}
                    <Link href="/components/livelist" className={A}>
                      Live List
                    </Link>
                    ,{" "}
                    <Link href="/components/popup" className={A}>
                      Popup
                    </Link>{" "}
                    and{" "}
                    <Link href="/components/agent-wallet" className={A}>
                      Agent Wallet
                    </Link>
                    .
                  </p>
                </>
              }
            >
              <Figure label="src/lab/lib/motion.ts" meta="Settle time">
                <PresetGrid />
              </Figure>
            </Section>

            <Section
              id="feel-vs-physics"
              kicker="03"
              title="Feel vs physics"
              line={
                <p>
                  Feel describes a spring by duration and bounce, the way
                  SwiftUI and Motion write it, and is the easier way to design.
                  Physics describes the same spring by stiffness, damping and
                  mass. They convert exactly.
                </p>
              }
            >
              <Figure label="Conversions" meta="mass = 1 by default">
                <dl>
                  {FORMULAS.map(([name, f, what]) => (
                    <div
                      key={name}
                      className="grid gap-1 border-b border-line px-4 py-4 last:border-b-0 sm:grid-cols-[132px_minmax(0,1fr)_minmax(0,0.8fr)] sm:items-baseline sm:gap-6"
                    >
                      <dt className="f-type-13 text-ink">{name}</dt>
                      <dd className="font-mono text-[13px] text-ink">{f}</dd>
                      <dd className="f-type-12 text-ink-3">{what}</dd>
                    </div>
                  ))}
                </dl>
              </Figure>
            </Section>

            <Section
              id="css-linear"
              kicker="04"
              title="Springs in CSS with linear()"
              line={
                <p>
                  CSS has no spring timing function, but{" "}
                  <code className={C}>linear()</code> can trace one through a
                  list of points. The CSS and Tailwind tabs sample the spring
                  at 48 evenly spaced points and set the duration to the moment
                  it settles.
                </p>
              }
            >
              <Figure
                label="sheet.css"
                meta="move · 387 ms"
                caption={
                  <>
                    The limit: a CSS spring is a recording. It always starts
                    from rest and can&rsquo;t pick up the velocity of an
                    interrupted animation or a drag. For those, use the Motion
                    output.
                  </>
                }
              >
                <pre className="overflow-x-auto bg-[var(--surface-2)] px-4 py-4 font-mono text-[12px] leading-[19px] text-ink">
                  <code>{`.sheet {\n  transition: transform 387ms linear(0, 0.0138, 0.0471, 0.1005, 0.157, …, 1);\n}`}</code>
                </pre>
              </Figure>
            </Section>

            <Section
              id="faq"
              kicker="05"
              title="Questions"
              line={
                <p>The short answers, for when you just need the number.</p>
              }
            >
              <div className="border-t border-line">
                {FAQ.map(([q, a]) => (
                  <details key={q} className="group border-b border-line">
                    <summary className="ring-focus flex cursor-pointer list-none items-center justify-between gap-4 rounded-[6px] py-4 text-[15px] tracking-[-0.01em] text-ink [&::-webkit-details-marker]:hidden">
                      {q}
                      <span
                        aria-hidden
                        className="relative size-3 shrink-0 text-ink-3"
                      >
                        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
                        <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current transition-transform duration-200 group-open:scale-y-0" />
                      </span>
                    </summary>
                    <p className="max-w-[640px] pb-5 text-[15px] leading-[1.7] text-ink-2">
                      {a}
                    </p>
                  </details>
                ))}
              </div>
            </Section>
          </div>
        </div>

        <div className="mt-24 sm:mt-32">
          <section className="flex flex-col items-start justify-between gap-6 border-t border-line pt-14 sm:flex-row sm:items-end sm:pt-20">
            <div>
              <h2 className="text-balance text-[24px] font-normal leading-[1.2] tracking-[-0.035em] text-ink">
                These springs ship with Detent.
                <br />
                <span className="text-quiet">
                  React components for AI products, with the motion already
                  tuned.
                </span>
              </h2>
            </div>
            <Link
              href="/components"
              {...buttonLook({ variant: "secondary", size: "md" })}
            >
              Browse components
            </Link>
          </section>
        </div>
      </div>
    </SitePage>
  );
}
