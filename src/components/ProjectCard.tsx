import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-[var(--card-soft)] opacity-70" />

      <div className="relative">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[var(--primary)]">
              {project.category}
            </p>

            <Link href={`/projects/${project.slug}`}>
              <h3 className="text-xl font-extrabold text-[var(--foreground)] group-hover:text-[var(--primary)]">
                {project.title}
              </h3>
            </Link>

            <p className="mt-1 text-sm text-[var(--muted)]">
              {project.subtitle}
            </p>

            {project.award && <AwardBadge award={project.award} />}
          </div>

          <span className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted)]">
            {project.period}
          </span>
        </div>

        <p className="mb-5 line-clamp-3 text-sm leading-6 text-[var(--muted)]">
          {project.description}
        </p>

        <div className="mb-5 flex flex-wrap gap-2">
          {project.techStack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <ul className="mb-6 space-y-2 text-sm text-[var(--muted)]">
          {project.highlights.slice(0, 3).map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
        >
          자세히 보기 →
        </Link>
      </div>
    </article>
  );
}

export function AwardBadge({ award }: { award: string }) {
  return (
    <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--primary)] px-3 py-1 text-xs font-bold text-white">
      <span aria-hidden="true">★</span>
      {award}
    </span>
  );
}
