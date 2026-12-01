"use client";

import { useState } from "react";
import BackLink from "@/components/ui/BackLink";
import FieldBackground from "@/components/effects/FieldBackground";
import FlowDiagram from "@/components/ui/FlowDiagram";
import Reveal from "@/components/ui/Reveal";
import StatusBadge from "@/components/ui/StatusBadge";
import StatsRow from "@/components/ui/StatsRow";
import TagChip from "@/components/ui/TagChip";
import { Project, PROJECTS, STATUS_LABELS } from "@/lib/projects";

// Derived once from the module-level PROJECTS list, not on every render.
const ALL_TAGS = Array.from(new Set(PROJECTS.flatMap((p) => p.tags)));
const STATS = [
  { value: PROJECTS.length, label: "Projects" },
  { value: PROJECTS.filter((p) => p.status === "released").length, label: "Released" },
  { value: PROJECTS.filter((p) => p.status === "active").length, label: "Active" },
  { value: PROJECTS.filter((p) => p.status === "completed").length, label: "Completed" },
];

function ProjectCard({ project }: { project: Project }) {
  const status = STATUS_LABELS[project.status];

  return (
    <article className="group grid gap-8 border border-line p-6 transition-colors duration-300 hover:border-signal/40 md:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] md:p-8">
      <div className="flex min-w-0 flex-col">
        <div className="mb-2 flex items-start justify-between gap-3">
          <h2 className="font-display text-2xl text-white md:text-3xl">{project.title}</h2>
          <StatusBadge tone={status.tone}>{status.label}</StatusBadge>
        </div>
        <p className="mb-5 font-mono text-[11px] tracking-wide text-white/35">{project.years}</p>

        <p className="mb-6 flex-1 font-sans text-sm leading-relaxed text-white/60 md:text-[15px]">
          {project.summary}
        </p>

        <p className="mb-2 font-mono text-[10px] tracking-[0.3em] text-white/35">BUILT WITH</p>
        <div className="mb-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <TagChip key={tag}>{tag}</TagChip>
          ))}
        </div>

        <div className="flex gap-4 border-t border-line pt-4">
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-signal/70 transition-colors hover:text-signal"
          >
            Source on GitHub ↗
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-signal/70 transition-colors hover:text-signal"
            >
              Live demo ↗
            </a>
          )}
        </div>
      </div>

      <FlowDiagram steps={project.flow} title={project.title} />
    </article>
  );
}

function FilterPill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`border px-3 py-1 font-mono text-xs transition-colors ${
        active
          ? "border-signal/50 bg-signal/10 text-signal"
          : "border-line text-white/50 hover:border-line-strong hover:text-white/80"
      }`}
    >
      {children}
    </button>
  );
}

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const filteredProjects = activeFilter
    ? PROJECTS.filter((p) => p.tags.includes(activeFilter))
    : PROJECTS;

  return (
    <div className="relative min-h-screen">
      <FieldBackground />
      <div className="relative px-6 py-20 md:px-12 lg:px-20">
        <BackLink label="Exit the workshop" />

        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.3em] text-signal/70">WORKSHOP</p>
            <h1 className="mt-4 font-display text-5xl text-white md:text-7xl">
              Where ideas become <span className="italic text-signal">code</span>
            </h1>
            <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-white/50">
              Published work only, newest first. Every project links to its source.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap items-center gap-2 border border-line p-4">
              <span className="font-mono text-xs text-white/40">Filter:</span>
              <FilterPill active={activeFilter === null} onClick={() => setActiveFilter(null)}>
                All
              </FilterPill>
              {ALL_TAGS.map((tag) => (
                <FilterPill
                  key={tag}
                  active={activeFilter === tag}
                  onClick={() => setActiveFilter(activeFilter === tag ? null : tag)}
                >
                  {tag}
                </FilterPill>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 grid gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </Reveal>

          {filteredProjects.length === 0 && (
            <div className="py-20 text-center">
              <p className="font-mono text-sm text-white/40">No projects match this filter.</p>
              <button
                onClick={() => setActiveFilter(null)}
                className="mt-4 font-mono text-xs text-signal hover:underline"
              >
                Clear filter
              </button>
            </div>
          )}

          <Reveal delay={0.2} className="mt-16">
            <StatsRow stats={STATS} />
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-16 text-center">
              <p className="mb-4 font-mono text-sm text-white/50">
                Want to collaborate, or just have questions.
              </p>
              <a
                href="https://github.com/AvanAvi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-line-strong px-6 py-3 font-mono text-sm text-white/70 transition-colors hover:border-signal/40 hover:text-signal"
              >
                Find me on GitHub →
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
