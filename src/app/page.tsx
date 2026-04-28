import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

const featuredProjects = projects.filter((project) => project.isFeatured);

const skills = {
  Backend: [
    "Java",
    "Spring Boot",
    "Spring Data JPA",
    "QueryDSL",
    "Spring Security",
    "JWT",
    "NestJS",
  ],
  Frontend: [
    "React",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "React Query",
  ],
  Database: ["MySQL", "Redis", "H2"],
  DevOps: ["AWS EC2", "RDS", "S3", "Docker", "GitHub Actions"],
};

export default function HomePage() {
  return (
    <div className="space-y-24">
      <section className="grid gap-10 py-16 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-neutral-500">
            Backend Developer
          </p>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            기록하고 개선하는
            <br />
            개발자 정서연입니다.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-700">
            Java/Spring 기반 백엔드 개발을 중심으로 확장 가능한 서비스 설계와
            성능 개선에 관심이 있습니다. React 기반 프론트엔드 경험을 바탕으로
            API 설계부터 UI 연동까지 서비스 흐름을 이해하며 개발합니다.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="rounded-full bg-neutral-950 px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-800"
            >
              프로젝트 보기
            </Link>
            <a
              href="https://github.com/seoyeon-jung"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-neutral-300 px-5 py-3 text-sm font-semibold hover:bg-white"
            >
              GitHub
            </a>
            <a
              href="https://daydream-sy.tistory.com/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-neutral-300 px-5 py-3 text-sm font-semibold hover:bg-white"
            >
              Blog
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-neutral-500">Current</p>
          <h2 className="mt-3 text-2xl font-bold">Passion Load Service</h2>
          <p className="mt-3 text-sm leading-6 text-neutral-700">
            NestJS 기반 REST API 설계 및 구현, Prisma ORM 기반 데이터 모델링,
            Swagger API 문서화, GitHub PR 기반 협업을 진행하고 있습니다.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["TypeScript", "NestJS", "Prisma", "Swagger"].map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-neutral-100 px-3 py-1 text-xs"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="grid gap-8 md:grid-cols-[0.35fr_0.65fr]">
        <h2 className="text-2xl font-bold">About</h2>
        <div className="space-y-4 text-neutral-700 leading-7">
          <p>
            저는 ‘기억’보다 ‘기록’을 좋아하는 개발자입니다. 개발 블로그에 학습
            과정과 트러블슈팅을 꾸준히 기록하며, 문제 해결 과정을 다시 활용할 수
            있는 지식으로 남기고 있습니다.
          </p>
          <p>
            프론트엔드 개발 경험을 통해 사용자의 화면과 데이터 흐름을 이해하게
            되었고, 현재는 백엔드 개발자로서 안정적인 API, 명확한 도메인 구조,
            성능 개선에 집중하고 있습니다.
          </p>
        </div>
      </section>

      <section id="skills" className="space-y-6">
        <h2 className="text-2xl font-bold">Skills</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm"
            >
              <h3 className="mb-4 font-bold">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-neutral-100 px-3 py-1 text-sm text-neutral-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="space-y-6">
        <h2 className="text-2xl font-bold">Experience</h2>
        <div className="space-y-4">
          {[
            {
              period: "2026.01 ~ 현재",
              title: "Passion Load Service",
              desc: "NestJS 기반 백엔드 개발 / NDA로 상세 내용 일부 비공개",
            },
            {
              period: "2025.03 ~ 2025.07",
              title: "SODA",
              desc: "프로젝트 관리 플랫폼 백엔드/풀스택 개발, API 성능 개선, DDD 리팩토링",
            },
            {
              period: "2024.11 ~ 2024.12",
              title: "DoDream",
              desc: "개발자 학습 문제 공유 플랫폼 백엔드/풀스택 개발",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm text-neutral-500">{item.period}</p>
              <h3 className="mt-2 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm text-neutral-700">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">Featured Projects</h2>
            <p className="mt-2 text-neutral-600">
              백엔드 중심의 최근 프로젝트와 성과 중심 프로젝트입니다.
            </p>
          </div>
          <Link href="/projects" className="text-sm font-semibold underline">
            전체 보기
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section
        id="study"
        className="rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm"
      >
        <h2 className="text-2xl font-bold">Study & Blog</h2>
        <p className="mt-4 leading-7 text-neutral-700">
          실수를 반복하지 않기 위해 학습 내용과 트러블슈팅을 블로그에
          기록합니다. 프로젝트에서 만난 문제, 라이브러리 사용법, 성능 개선 과정
          등을 정리하며 꾸준히 성장하고 있습니다.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="https://daydream-sy.tistory.com/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-neutral-950 px-5 py-3 text-sm font-semibold text-white"
          >
            블로그 바로가기
          </a>
        </div>
      </section>

      <section id="contact" className="pb-10">
        <h2 className="text-2xl font-bold">Contact</h2>
        <div className="mt-4 space-y-2 text-neutral-700">
          <p>Email. jungluchia1204@gmail.com</p>
          <p>GitHub. @seoyeon-jung</p>
          <p>Blog. daydream-sy.tistory.com</p>
        </div>
      </section>
    </div>
  );
}
