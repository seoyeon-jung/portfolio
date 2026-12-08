import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

const featuredProjects = projects.filter((project) => project.isFeatured);
const currentProject = projects.find((project) => project.slug === "doksoing");

const skillDetails = [
  {
    title: "Java / Spring Boot",
    desc: "REST API 설계, JPA 기반 데이터 처리, QueryDSL 동적 쿼리 구현",
  },
  {
    title: "NestJS",
    desc: "모듈 기반 API 설계, Prisma ORM, Swagger 문서화",
  },
  {
    title: "React / TypeScript",
    desc: "컴포넌트 기반 UI 개발, 상태관리, API 연동 경험",
  },
  {
    title: "Infra / Test",
    desc: "Docker Compose, GCP, AWS, GitHub Actions, Testcontainers 기반 실제 MySQL 테스트",
  },
  {
    title: "AI 도구",
    desc: "Claude Code에 규칙 파일(CLAUDE.md)과 계획 승인 절차를 두고, 테스트와 기록으로 AI 결과를 검증",
  },
];

const coreExperience = [
  "독서잉: 기획부터 배포까지 1인 개발, 테스트 349개",
  "동시 요청 100개에서도 '읽는 중 최대 10권' 유지 (비관적 락)",
  "SODA 질문 목록 조회 API 416ms → 45ms, 661ms → 129ms",
  "DoDream: KOSTA 최종 프로젝트 최우수상, 팀장 + 프론트엔드 총괄",
];

export default function HomePage() {
  return (
    <div className="space-y-28">
      {/* Hero */}
      <section className="grid gap-12 py-20 md:grid-cols-[1.15fr_0.85fr] md:items-center">
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.28em] text-[var(--primary)]">
            Software Engineer
          </p>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[var(--foreground)] md:text-6xl">
            서비스를
            <br />
            끝까지 만드는
            <br />
            개발자 정서연입니다.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            Java/Spring 백엔드를 중심으로, 프론트엔드와 AI 도구까지 활용해
            서비스를 끝까지 만드는 개발자입니다.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
            >
              프로젝트 보기
            </Link>

            <a
              href="https://github.com/seoyeon-jung"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[var(--border)] bg-[var(--card)] px-5 py-3 text-sm font-semibold"
            >
              GitHub
            </a>

            <a
              href="https://daydream-sy.tistory.com/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[var(--border)] bg-[var(--card)] px-5 py-3 text-sm font-semibold"
            >
              Blog
            </a>
          </div>
        </div>

        <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-8 shadow-sm">
          <p className="text-sm font-semibold text-[var(--primary)]">Current</p>

          <h2 className="mt-3 text-2xl font-extrabold text-[var(--foreground)]">
            독서잉
          </h2>

          <p className="mt-4 leading-7 text-[var(--muted)]">
            하루가 책장 한 칸이 되는 달력형 독서 기록 서비스를 혼자 만들어
            운영하고 있습니다. 구현은 Claude Code 에이전트에 맡기고, 동시성과
            외부 API 약관은 실제 MySQL 테스트와 측정으로 검증했습니다.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {["Spring Boot 4", "React 19", "MySQL 8", "Claude Code"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--border)] px-3 py-1 text-xs"
                >
                  {item}
                </span>
              ),
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {currentProject?.links?.website && (
              <a
                href={currentProject.links.website}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
              >
                서비스 열기
              </a>
            )}
            <Link
              href="/projects/doksoing"
              className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold"
            >
              케이스 스터디
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="grid gap-10 md:grid-cols-[0.35fr_0.65fr]">
        <h2 className="text-2xl font-extrabold text-[var(--foreground)]">
          Introduce
        </h2>

        <div className="space-y-4">
          {[
            "성능 병목과 동시성 문제를 측정과 테스트로 확인하고 개선합니다.",
            "API 설계부터 프론트엔드 화면, 배포까지 함께 만듭니다.",
            "AI 도구에 일을 맡기되, 판단과 검증은 직접 하고 기록으로 남깁니다.",
            "트러블슈팅과 학습 내용을 블로그에 꾸준히 기록합니다.",
          ].map((item) => (
            <div
              key={item}
              className="flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4"
            >
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[var(--primary)]" />
              <p className="text-[var(--muted)]">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Experience */}
      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold text-[var(--foreground)]">
          Core Experience
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          {coreExperience.map((item) => (
            <div
              key={item}
              className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm"
            >
              <p className="font-semibold text-[var(--foreground)]">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SODA Case Study */}
      <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-10 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-[var(--primary)]">
          Main Case Study
        </p>

        <h2 className="mt-4 text-3xl font-extrabold text-[var(--foreground)]">
          SODA 성능 개선 프로젝트
        </h2>

        <p className="mt-4 max-w-3xl leading-8 text-[var(--muted)]">
          최근 질문 목록 조회 API가 416ms 걸렸습니다. EXPLAIN에서 정렬이
          filesort로 처리되는 것을 확인하고, 복합 인덱스와 projectId 유무에
          따른 동적 조인을 적용해 45ms로 줄였습니다 (본인 PR #347).
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-[var(--card-soft)] p-6 text-center">
            <p className="text-sm text-[var(--muted)]">Before</p>
            <p className="mt-2 text-3xl font-extrabold">416ms</p>
          </div>

          <div className="rounded-2xl bg-[var(--card-soft)] p-6 text-center">
            <p className="text-sm text-[var(--muted)]">After</p>
            <p className="mt-2 text-3xl font-extrabold">45ms</p>
          </div>

          <div className="rounded-2xl bg-[var(--card-soft)] p-6 text-center">
            <p className="text-sm text-[var(--muted)]">Improvement</p>
            <p className="mt-2 text-3xl font-extrabold text-[var(--primary)]">
              9.2x
            </p>
          </div>
        </div>

        <div className="mt-8">
          <Link
            href="/projects/soda"
            className="rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white"
          >
            자세히 보기
          </Link>
        </div>
      </section>

      {/* Skills */}
      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold text-[var(--foreground)]">
          Skills
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          {skillDetails.map((skill) => (
            <div
              key={skill.title}
              className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--card)] p-6"
            >
              <h3 className="font-bold text-[var(--foreground)]">
                {skill.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {skill.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-extrabold text-[var(--foreground)]">
            Featured Projects
          </h2>

          <Link
            href="/projects"
            className="text-sm font-semibold text-[var(--primary)]"
          >
            전체 보기
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="pb-10">
        <h2 className="text-2xl font-extrabold text-[var(--foreground)]">
          Contact
        </h2>

        <div className="mt-4 space-y-2 text-[var(--muted)]">
          <p>Email. jungluchia1204@gmail.com</p>
          <p>GitHub. @seoyeon-jung</p>
          <p>Blog. daydream-sy.tistory.com</p>
        </div>
      </section>
    </div>
  );
}
