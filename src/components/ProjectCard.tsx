import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
            {project.category}
          </p>
          <Link href={`/projects/${project.slug}`}>
            <h3 className="text-xl font-bold group-hover:underline">
              {project.title}
            </h3>
          </Link>
          <p className="mt-1 text-sm text-neutral-600">{project.subtitle}</p>
        </div>

        <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-600">
          {project.period}
        </span>
      </div>

      <p className="mb-4 line-clamp-3 text-sm leading-6 text-neutral-700">
        {project.description}
      </p>

      <div className="mb-4 flex flex-wrap gap-2">
        {project.techStack.slice(0, 6).map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700"
          >
            {tech}
          </span>
        ))}
      </div>

      <ul className="mb-5 space-y-1 text-sm text-neutral-700">
        {project.highlights.slice(0, 3).map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>

      <Link
        href={`/projects/${project.slug}`}
        className="text-sm font-semibold text-neutral-950 underline-offset-4 hover:underline"
      >
        자세히 보기 →
      </Link>
    </article>
  );
}
