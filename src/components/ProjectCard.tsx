import Link from "next/link";
import type { Project } from "@/data/projects";

/** 리스트형 프로젝트 항목: 왼쪽 기간, 오른쪽 제목·설명·기술 */
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group grid gap-2 border-t border-[var(--border)] py-6 md:grid-cols-[9rem_1fr] md:gap-6"
    >
      <p className="pt-0.5 text-sm tabular-nums text-[var(--subtle)]">
        {project.period}
      </p>

      <div>
        <h3 className="flex items-center gap-2 text-lg font-semibold text-[var(--foreground)]">
          <span className="underline-offset-4 group-hover:underline">
            {project.title}
          </span>
          <span
            aria-hidden="true"
            className="text-[var(--subtle)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--foreground)]"
          >
            →
          </span>
        </h3>

        <p className="mt-1 text-[15px] text-[var(--muted)]">
          {project.subtitle}
        </p>

        {project.award && <AwardBadge award={project.award} />}

        <p className="mt-3 text-sm text-[var(--subtle)]">
          {project.techStack.slice(0, 5).join(" · ")}
        </p>
      </div>
    </Link>
  );
}

export function AwardBadge({ award }: { award: string }) {
  return (
    <span className="mt-3 inline-flex items-center gap-1.5 rounded border border-[var(--foreground)] px-2 py-0.5 text-xs font-medium text-[var(--foreground)]">
      <span aria-hidden="true">★</span>
      {award}
    </span>
  );
}
