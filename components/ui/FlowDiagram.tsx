import { FlowStep } from "@/lib/projects";

/**
 * Draws a project's flow as boxes joined by downward arrows, in the
 * site's palette. A step with several nodes puts them side by side.
 * Plain HTML and CSS, so it scales to any width and needs no image files.
 */
export default function FlowDiagram({ steps, title }: { steps: FlowStep[]; title: string }) {
  return (
    <figure
      aria-label={`How ${title} works`}
      className="flex flex-col items-stretch border border-line bg-ink-950/60 p-4 md:p-5"
    >
      <figcaption className="mb-4 font-mono text-[10px] tracking-[0.3em] text-signal/60">
        HOW IT WORKS
      </figcaption>
      <ol className="flex flex-col items-stretch">
        {steps.map((step, i) => (
          <li key={i} className="flex flex-col items-center">
            {i > 0 && <Arrow />}
            <div className="flex w-full gap-2">
              {step.nodes.map((node) => (
                <div
                  key={node.label}
                  className={`flex-1 border px-3 py-2 text-center ${
                    i === steps.length - 1
                      ? "border-signal/50 bg-signal/5"
                      : "border-line-strong bg-ink-900/60"
                  }`}
                >
                  <p className="font-sans text-[13px] leading-snug text-white/80">{node.label}</p>
                  {node.detail && (
                    <p className="mt-0.5 font-mono text-[10px] leading-snug text-white/40">{node.detail}</p>
                  )}
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function Arrow() {
  return (
    <svg aria-hidden width="12" height="22" viewBox="0 0 12 22" className="my-1 text-signal/60">
      <line x1="6" y1="0" x2="6" y2="16" stroke="currentColor" strokeWidth="1.5" />
      <path d="M1 14 L6 21 L11 14" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
