import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

const featuredProjects = projects.filter((project) => project.isFeatured);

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
    title: "Infra / DevOps",
    desc: "AWS EC2, RDS, S3, Docker, GitHub Actions 경험",
  },
];

const coreExperience = [
  "질문 목록 조회 API 성능 개선 (416ms → 45ms)",
  "DDD 기반 멀티 모듈 아키텍처 리팩토링",
  "NestJS + Prisma 기반 REST API 설계",
  "SSE 기반 실시간 댓글 알림 기능 구현",
];

export default function HomePage() {
  return (
    <div className="space-y-28">
      {/* Hero */}
      <section className="grid gap-12 py-20 md:grid-cols-[1.15fr_0.85fr] md:items-center">
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.28em] text-[var(--primary)]">
            Backend Developer
          </p>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[var(--foreground)] md:text-6xl">
            문제를 분석하고,
            <br />
            구조로 해결하는
            <br />
            백엔드 개발자 정서연입니다.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            Java/Spring 기반 백엔드 개발을 중심으로 확장 가능한 서비스 설계와
            성능 개선에 관심이 있습니다. 프론트엔드 경험을 바탕으로 사용자
            흐름까지 이해하며 개발합니다.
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
            Passion Load Service
          </h2>

          <p className="mt-4 leading-7 text-[var(--muted)]">
            NestJS 기반 REST API 개발과 프론트엔드 UI 기능 구현을 함께 담당하고
            있습니다. Prisma ORM 데이터 모델링, Swagger 문서화, GitHub PR 협업을
            진행하고 있습니다.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {["NestJS", "TypeScript", "Prisma", "Swagger"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-[var(--border)] px-3 py-1 text-xs"
              >
                {item}
              </span>
            ))}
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
            "성능 병목을 분석하고 개선하는 과정에 흥미를 느낍니다.",
            "API 설계부터 프론트엔드 연동 흐름까지 함께 고려합니다.",
            "트러블슈팅과 학습 내용을 블로그에 꾸준히 기록합니다.",
            "협업을 위해 문서화와 PR 리뷰 문화를 중요하게 생각합니다.",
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
          질문 목록 조회 API에서 응답 속도 저하 문제를 발견했습니다. StopWatch와
          EXPLAIN으로 병목 지점을 분석하고, 복합 인덱스 + QueryDSL 동적 쿼리를
          적용해 성능을 개선했습니다.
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
