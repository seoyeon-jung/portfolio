import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  const backendProjects = projects.filter(
    (project) =>
      project.category === "Backend" || project.category === "Fullstack",
  );

  const frontendProjects = projects.filter(
    (project) =>
      project.category === "Frontend" || project.category === "Mobile",
  );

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
          최근 백엔드 프로젝트를 중심으로, 이전 프론트엔드 프로젝트까지 함께
          정리했습니다. 프론트엔드 경험을 바탕으로 서비스 흐름을 이해하고,
          백엔드에서는 안정적인 API와 확장 가능한 구조를 고민합니다.
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold text-[var(--foreground)]">
          Backend / Fullstack
        </h2>

        <div className="grid gap-5 md:grid-cols-2">
          {backendProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold text-[var(--foreground)]">
          Frontend Archive
        </h2>

        <p className="max-w-3xl leading-7 text-[var(--muted)]">
          프론트엔드 개발자로 시작하며 인증, 상태 관리, 반응형 UI, 배포, 에러
          모니터링, 사용자 피드백 분석을 경험했습니다.
        </p>

        <div className="grid gap-5 md:grid-cols-3">
          {frontendProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
