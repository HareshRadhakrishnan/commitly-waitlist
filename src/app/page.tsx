import Link from "next/link"
import { Sparkles, Zap, Layers, Mic2 } from "lucide-react"
import { WaitlistForm } from "@/components/waitlist-form"

/* ─── Simplified workflow SVG diagram ────────────────────────────────────── */
const WorkflowDiagram = () => (
  <svg
    viewBox="0 0 460 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full max-w-md"
    role="img"
    aria-label="Workflow: commits flow through a significance filter into LinkedIn, X, and Changelog drafts"
  >
    {/* GitHub node */}
    <rect
      x="8"
      y="55"
      width="106"
      height="50"
      rx="8"
      fill="#18181b"
      stroke="rgba(255,255,255,0.08)"
      strokeWidth="1"
    />
    <text
      x="61"
      y="75"
      textAnchor="middle"
      fill="#52525b"
      fontSize="8"
      fontFamily="ui-monospace,monospace"
      letterSpacing="0.08em"
    >
      GITHUB
    </text>
    <text
      x="61"
      y="90"
      textAnchor="middle"
      fill="#fafafa"
      fontSize="10"
      fontWeight="500"
      fontFamily="ui-monospace,monospace"
    >
      acme/app
    </text>
    <text
      x="61"
      y="104"
      textAnchor="middle"
      fill="#3f3f46"
      fontSize="8"
      fontFamily="ui-monospace,monospace"
    >
      12 commits
    </text>

    {/* Arrow: GitHub → Filter */}
    <line
      x1="114"
      y1="80"
      x2="158"
      y2="80"
      stroke="rgba(255,255,255,0.1)"
      strokeWidth="1"
    />
    <polyline
      points="154,76 158,80 154,84"
      stroke="rgba(255,255,255,0.1)"
      strokeWidth="1"
      fill="none"
    />

    {/* Filter node */}
    <rect
      x="158"
      y="55"
      width="120"
      height="50"
      rx="8"
      fill="#18181b"
      stroke="rgba(255,255,255,0.12)"
      strokeWidth="1"
    />
    <text
      x="218"
      y="75"
      textAnchor="middle"
      fill="#52525b"
      fontSize="8"
      fontFamily="ui-monospace,monospace"
      letterSpacing="0.08em"
    >
      SIGNIFICANCE
    </text>
    <text
      x="218"
      y="90"
      textAnchor="middle"
      fill="#fafafa"
      fontSize="10"
      fontWeight="500"
      fontFamily="ui-monospace,monospace"
    >
      Filter
    </text>
    <text
      x="218"
      y="104"
      textAnchor="middle"
      fill="#a78bfa"
      fontSize="8"
      fontFamily="ui-monospace,monospace"
    >
      1 signal
    </text>

    {/* Arrow: Filter → LinkedIn (violet, animated) */}
    <path d="M278,70 L334,28" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="4 4">
      <animate
        attributeName="stroke-dashoffset"
        from="0"
        to="-8"
        dur="1.5s"
        repeatCount="indefinite"
      />
    </path>
    <polyline
      points="330,31 334,28 333,34"
      stroke="#a78bfa"
      strokeWidth="1.5"
      fill="none"
    />

    {/* Arrow: Filter → X */}
    <line
      x1="278"
      y1="80"
      x2="334"
      y2="80"
      stroke="rgba(255,255,255,0.08)"
      strokeWidth="1"
    />
    <polyline
      points="330,76 334,80 330,84"
      stroke="rgba(255,255,255,0.08)"
      strokeWidth="1"
      fill="none"
    />

    {/* Arrow: Filter → Changelog */}
    <path
      d="M278,90 L334,132"
      stroke="rgba(255,255,255,0.08)"
      strokeWidth="1"
    />
    <polyline
      points="330,129 334,132 331,126"
      stroke="rgba(255,255,255,0.08)"
      strokeWidth="1"
      fill="none"
    />

    {/* LinkedIn node (violet border = signal) */}
    <rect
      x="334"
      y="10"
      width="118"
      height="36"
      rx="8"
      fill="#18181b"
      stroke="#a78bfa"
      strokeWidth="1"
      strokeOpacity="0.4"
    />
    <text
      x="393"
      y="26"
      textAnchor="middle"
      fill="#a78bfa"
      fontSize="8"
      fontFamily="ui-monospace,monospace"
      letterSpacing="0.06em"
    >
      LINKEDIN
    </text>
    <text
      x="393"
      y="39"
      textAnchor="middle"
      fill="#fafafa"
      fontSize="9"
      fontFamily="ui-monospace,monospace"
    >
      Draft ready →
    </text>

    {/* X node */}
    <rect
      x="334"
      y="62"
      width="118"
      height="36"
      rx="8"
      fill="#18181b"
      stroke="rgba(255,255,255,0.08)"
      strokeWidth="1"
    />
    <text
      x="393"
      y="78"
      textAnchor="middle"
      fill="#52525b"
      fontSize="8"
      fontFamily="ui-monospace,monospace"
      letterSpacing="0.06em"
    >
      X THREAD
    </text>
    <text
      x="393"
      y="91"
      textAnchor="middle"
      fill="#fafafa"
      fontSize="9"
      fontFamily="ui-monospace,monospace"
    >
      Draft ready →
    </text>

    {/* Changelog node */}
    <rect
      x="334"
      y="114"
      width="118"
      height="36"
      rx="8"
      fill="#18181b"
      stroke="rgba(255,255,255,0.08)"
      strokeWidth="1"
    />
    <text
      x="393"
      y="130"
      textAnchor="middle"
      fill="#52525b"
      fontSize="8"
      fontFamily="ui-monospace,monospace"
      letterSpacing="0.06em"
    >
      CHANGELOG
    </text>
    <text
      x="393"
      y="143"
      textAnchor="middle"
      fill="#fafafa"
      fontSize="9"
      fontFamily="ui-monospace,monospace"
    >
      Entry drafted →
    </text>
  </svg>
)

/* ─── Feature bullets ─────────────────────────────────────────────────────── */
const features = [
  {
    icon: Zap,
    label: "Significance filter",
    detail: "Skips typos and refactors, surfaces real value",
  },
  {
    icon: Layers,
    label: "Multi-platform drafts",
    detail: "LinkedIn, X, and changelog in one pass",
  },
  {
    icon: Mic2,
    label: "Brand voice",
    detail: "Learns your tone from a few example posts",
  },
]

/* ─── Page ────────────────────────────────────────────────────────────────── */
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Nav */}
      <nav
        className="sticky top-0 z-50 border-b"
        style={{ borderColor: "var(--border)", background: "rgba(10,10,10,0.8)", backdropFilter: "blur(8px)" }}
      >
        <div className="mx-auto flex max-w-4xl items-center px-6 py-4">
          <Link
            href="/"
            className="flex items-center gap-2"
            aria-label="Commitly home"
          >
            <div
              className="flex size-7 items-center justify-center rounded-lg border"
              style={{ background: "var(--card)", borderColor: "var(--border)" }}
            >
              <Sparkles
                className="size-3.5"
                style={{ color: "var(--brand)" }}
                strokeWidth={1.5}
              />
            </div>
            <span className="text-[15px] font-semibold text-foreground">
              Commitly
            </span>
          </Link>
        </div>
      </nav>

      {/* Hero + form */}
      <main className="flex flex-1 flex-col items-center">
        <section className="relative w-full overflow-hidden border-b" style={{ borderColor: "var(--border)" }}>
          {/* Subtle grid overlay */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
            aria-hidden="true"
          />

          <div className="relative mx-auto flex max-w-xl flex-col items-center gap-8 px-6 py-24 text-center md:py-32">
            {/* Eyebrow */}
            <div
              className="inline-flex items-center gap-2 rounded-full border px-3 py-1"
              style={{ background: "var(--card)", borderColor: "var(--border)" }}
            >
              <span
                className="size-1.5 rounded-full"
                style={{ background: "var(--brand)" }}
                aria-hidden="true"
              />
              <span
                className="text-xs font-medium tracking-wide"
                style={{ color: "var(--muted-foreground)" }}
              >
                Early access
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <h1
                className="text-[44px] font-bold leading-[1.1] tracking-[-0.03em] md:text-5xl"
                style={{ color: "var(--foreground)" }}
              >
                Ship great work.
                <br />
                Let the world see it.
              </h1>
            </div>

            {/* Subhead */}
            <p
              className="text-lg leading-relaxed"
              style={{ color: "var(--muted-foreground)" }}
            >
              Commitly turns your Git commits into LinkedIn posts, X threads,
              and changelogs—automatically. Be among the first when we launch.
            </p>

            {/* Form */}
            <div className="w-full max-w-md">
              <WaitlistForm />
            </div>

            {/* Micro-trust */}
            <p
              className="text-xs"
              style={{ color: "rgba(161,161,170,0.5)" }}
            >
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </section>

        {/* Feature bullets */}
        <section
          className="w-full border-b py-14"
          style={{ borderColor: "var(--border)" }}
          aria-label="Product features"
        >
          <div className="mx-auto max-w-3xl px-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {features.map(({ icon: Icon, label, detail }) => (
                <div
                  key={label}
                  className="flex flex-col gap-3 rounded-2xl border p-5"
                  style={{
                    background: "var(--card)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div
                    className="flex size-9 items-center justify-center rounded-xl border"
                    style={{
                      background: "var(--background)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <Icon
                      className="size-4"
                      style={{ color: "var(--brand)" }}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {label}
                    </p>
                    <p
                      className="mt-1 text-xs leading-relaxed"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      {detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Workflow diagram */}
        <section
          className="w-full py-16"
          aria-label="How Commitly works"
        >
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 px-6">
            <div className="text-center">
              <p
                className="mb-2 text-xs font-medium uppercase tracking-widest"
                style={{ color: "rgba(161,161,170,0.4)" }}
              >
                How it works
              </p>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--muted-foreground)" }}
              >
                One push. One filter. Three drafts ready to review.
              </p>
            </div>
            <WorkflowDiagram />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className="border-t py-8"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="mx-auto max-w-4xl px-6">
          <p
            className="text-sm"
            style={{ color: "var(--muted-foreground)" }}
          >
            © {new Date().getFullYear()} Commitly
          </p>
        </div>
      </footer>
    </div>
  )
}
