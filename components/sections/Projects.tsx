"use client";

import { useTransition } from "@/app/transition-provider";
import Reveal from "@/components/ui/Reveal";
import SignalButton from "@/components/ui/SignalButton";
import { PROJECTS } from "@/lib/projects";

export default function Projects() {
  const { startTransition } = useTransition();

  return (
    <section className="relative px-6 py-28 md:px-12 lg:px-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.3em] text-signal/70">PROJECTS</p>
          <h2 className="mt-4 font-display text-5xl text-white md:text-6xl">
            What I <span className="italic text-signal">Build</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-xl font-display text-2xl italic leading-relaxed text-white/80 md:text-3xl">
            Every project starts as an anomaly: something that should not work,
            until it does.
          </p>
        </Reveal>

        <Reveal delay={0.2} className="mt-14">
          <ul className="border-t border-line">
            {PROJECTS.map((project) => (
              <li
                key={project.slug}
                className="grid gap-2 border-b border-line py-6 sm:grid-cols-[12rem_1fr] sm:gap-8"
              >
                <span className="font-display text-xl text-white">{project.title}</span>
                <span className="font-sans text-sm leading-relaxed text-white/50">
                  {project.tagline}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-12">
            <SignalButton variant="primary" onClick={() => startTransition("/projects", "workshop")}>
              Enter the workshop
            </SignalButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
