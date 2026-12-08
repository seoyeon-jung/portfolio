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

const introduce = [
  "성능 병목과 동시성 문제를 측정과 테스트로 확인하고 개선합니다.",
  "API 설계부터 프론트엔드 화면, 배포까지 함께 만듭니다.",
  "AI 도구에 일을 맡기되, 판단과 검증은 직접 하고 기록으로 남깁니다.",
  "트러블슈팅과 학습 내용을 블로그에 꾸준히 기록합니다.",
];

const coreExperience = [
  "독서잉: 기획부터 배포까지 1인 개발, 테스트 349개",
  "동시 요청 100개에서도 '읽는 중 최대 10권' 유지 (비관적 락)",
  "SODA 질문 목록 조회 API 416ms → 45ms, 661ms → 129ms",
  "DoDream: KOSTA 최종 프로젝트 최우수상, 팀장 + 프론트엔드 총괄",
];

const contacts = [
  {
    label: "Email",
    value: "jungluchia1204@gmail.com",
    href: "mailto:jungluchia1204@gmail.com",
  },
  {
    label: "GitHub",
    value: "@seoyeon-jung",
    href: "https://github.com/seoyeon-jung",
  },
  {
    label: "Blog",
    value: "daydream-sy.tistory.com",
    href: "https://daydream-sy.tistory.com/",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-24">
      {/* Hero */}
      <section>
        <p className="text-sm text-[var(--muted)]">
          Software Developer · Java / Spring
        </p>

        <h1 className="mt-4 text-3xl font-bold leading-[1.35] tracking-tight text-[var(--foreground)] md:text-[2.75rem]">
          서비스를 끝까지 만드는
          <br />
          개발자 정서연입니다.
        </h1>

        <p className="mt-6 max-w-xl text-[17px] leading-8 text-[var(--muted)]">
          Java/Spring 백엔드를 중심으로, 프론트엔드와 AI 도구까지 활용해
          서비스를 끝까지 만드는 개발자입니다.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/projects"
            className="rounded-md bg-[var(--foreground)] px-4 py-2.5 text-sm font-medium text-[var(--background)] transition-opacity hover:opacity-80"
          >
            프로젝트 보기
          </Link>
          <a
            href="https://github.com/seoyeon-jung"
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-[var(--border)] px-4 py-2.5 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--foreground)]"
          >
            GitHub
          </a>
          <a
            href="https://daydream-sy.tistory.com/"
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-[var(--border)] px-4 py-2.5 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--foreground)]"
          >
            Blog
          </a>
        </div>
      </section>

      {/* 01 About */}
      <Section index="01" title="About">
        <ul className="space-y-3">
          {introduce.map((item) => (
            <li
              key={item}
              className="flex gap-3 text-[16px] leading-7 text-[var(--muted)]"
            >
              <span className="text-[var(--subtle)]">—</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* 02 Now */}
      {currentProject && (
        <Section index="02" title="Now">
          <div className="rounded-lg border border-[var(--border)] p-6">
            <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--foreground)]" />
              운영 중
            </div>

            <h3 className="mt-3 text-xl font-semibold text-[var(--foreground)]">
              독서잉
            </h3>

            <p className="mt-3 leading-7 text-[var(--muted)]">
              하루가 책장 한 칸이 되는 달력형 독서 기록 서비스를 혼자 만들어
              운영하고 있습니다. 구현은 Claude Code 에이전트에 맡기고, 동시성과
              외부 API 약관은 실제 MySQL 테스트와 측정으로 검증했습니다.
            </p>

            <p className="mt-4 text-sm text-[var(--subtle)]">
              Spring Boot 4 · React 19 · MySQL 8 · Claude Code
            </p>

            <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium">
              {currentProject.links?.website && (
                <a
                  href={currentProject.links.website}
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4 hover:opacity-70"
                >
                  서비스 열기 ↗
                </a>
              )}
              <Link
                href="/projects/doksoing"
                className="underline underline-offset-4 hover:opacity-70"
              >
                케이스 스터디 →
              </Link>
            </div>
          </div>
        </Section>
      )}

      {/* 03 Experience */}
      <Section index="03" title="Experience">
        <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {coreExperience.map((item) => (
            <li
              key={item}
              className="py-4 text-[16px] font-medium text-[var(--foreground)]"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <p className="text-sm text-[var(--muted)]">Case Study</p>
          <h3 className="mt-2 text-xl font-semibold text-[var(--foreground)]">
            SODA 성능 개선 프로젝트
          </h3>
          <p className="mt-3 leading-7 text-[var(--muted)]">
            최근 질문 목록 조회 API가 416ms 걸렸습니다. EXPLAIN에서 정렬이
            filesort로 처리되는 것을 확인하고, 복합 인덱스와 projectId 유무에
            따른 동적 조인을 적용해 45ms로 줄였습니다 (본인 PR #347).
          </p>

          <dl className="mt-6 grid grid-cols-3 border-y border-[var(--border)]">
            {[
              { label: "Before", value: "416ms" },
              { label: "After", value: "45ms" },
              { label: "Improvement", value: "9.2x" },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className={`py-5 ${i > 0 ? "border-l border-[var(--border)] pl-5" : ""}`}
              >
                <dt className="text-xs text-[var(--muted)]">{stat.label}</dt>
                <dd className="mt-1 text-2xl font-bold tabular-nums tracking-tight text-[var(--foreground)] md:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <Link
            href="/projects/soda"
            className="mt-5 inline-block text-sm font-medium underline underline-offset-4 hover:opacity-70"
          >
            자세히 보기 →
          </Link>
        </div>
      </Section>

      {/* 04 Projects */}
      <Section
        index="04"
        title="Projects"
        action={
          <Link
            href="/projects"
            className="text-sm text-[var(--muted)] hover:text-[var(--foreground)]"
          >
            전체 보기 →
          </Link>
        }
      >
        <div className="border-b border-[var(--border)]">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      {/* 05 Skills */}
      <Section index="05" title="Skills">
        <dl className="space-y-5">
          {skillDetails.map((skill) => (
            <div
              key={skill.title}
              className="grid gap-1 md:grid-cols-[11rem_1fr] md:gap-6"
            >
              <dt className="font-medium text-[var(--foreground)]">
                {skill.title}
              </dt>
              <dd className="leading-7 text-[var(--muted)]">{skill.desc}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* 06 Contact */}
      <Section index="06" title="Contact">
        <dl className="space-y-3">
          {contacts.map((contact) => (
            <div key={contact.label} className="grid grid-cols-[5rem_1fr]">
              <dt className="text-[var(--muted)]">{contact.label}</dt>
              <dd>
                <a
                  href={contact.href}
                  target={contact.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="text-[var(--foreground)] underline-offset-4 hover:underline"
                >
                  {contact.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </Section>
    </div>
  );
}

/** 번호가 붙은 섹션: 01 About 처럼 순서를 보여 준다 */
function Section({
  index,
  title,
  action,
  children,
}: {
  index: string;
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="mb-6 flex items-baseline justify-between">
        <h2 className="flex items-baseline gap-3 text-lg font-semibold text-[var(--foreground)]">
          <span className="text-sm font-normal tabular-nums text-[var(--subtle)]">
            {index}
          </span>
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}
