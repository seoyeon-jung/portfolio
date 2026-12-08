import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  const featuredProjects = projects.filter((project) => project.isFeatured);
  const archiveProjects = projects.filter((project) => !project.isFeatured);

  return (
    <div className="space-y-14">
      <section>
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-[var(--primary)]">
          Projects
        </p>

        <h1 className="text-4xl font-extrabold text-[var(--foreground)]">
          프로젝트
        </h1>

        <p className="mt-4 max-w-3xl leading-7 text-[var(--muted)]">
          대표 프로젝트는 문제 → 원인 → 선택지 → 결정 → 결과 순서의 케이스
          스터디로 정리했습니다. 팀 성과와 개인 기여를 나눠 적었고, AI에 맡긴
          것과 직접 판단·검증한 것도 구분했습니다.
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold text-[var(--foreground)]">
          대표 프로젝트
        </h2>

        <div className="grid gap-5 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold text-[var(--foreground)]">
          Archive
        </h2>

        <p className="max-w-3xl leading-7 text-[var(--muted)]">
          다직군 팀 프로젝트, NDA 프로젝트, 프론트엔드로 시작했던
          2022~2023년의 프로젝트입니다.
        </p>

        <div className="grid gap-5 md:grid-cols-3">
          {archiveProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
