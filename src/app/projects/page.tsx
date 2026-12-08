import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  const featuredProjects = projects.filter((project) => project.isFeatured);
  const archiveProjects = projects.filter((project) => !project.isFeatured);

  return (
    <div className="space-y-20">
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)]">
          프로젝트
        </h1>

        <p className="mt-4 max-w-2xl leading-7 text-[var(--muted)]">
          대표 프로젝트는 문제 → 원인 → 선택지 → 결정 → 결과 순서의 케이스
          스터디로 정리했습니다. 팀 성과와 개인 기여를 나눠 적었고, AI에 맡긴
          것과 직접 판단·검증한 것도 구분했습니다.
        </p>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-[var(--foreground)]">
          대표 프로젝트
        </h2>

        <div className="border-b border-[var(--border)]">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-[var(--foreground)]">
          Archive
        </h2>

        <p className="mb-4 mt-2 text-sm leading-6 text-[var(--muted)]">
          다직군 팀 프로젝트, NDA 프로젝트, 프론트엔드로 시작했던
          2022~2023년의 프로젝트입니다.
        </p>

        <div className="border-b border-[var(--border)]">
          {archiveProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
