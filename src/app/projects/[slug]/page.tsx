import { notFound } from "next/navigation";
import Link from "next/link";
import { AwardBadge } from "@/components/ProjectCard";
import { projects, type ProblemSolving } from "@/data/projects";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | 정서연 포트폴리오`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const meta = [
    { label: "기간", value: project.period },
    { label: "역할", value: project.role },
    ...(project.team ? [{ label: "팀 구성", value: project.team }] : []),
    { label: "기술", value: project.techStack.join(" · ") },
  ];

  const links = [
    { label: "GitHub", href: project.links?.github },
    { label: "BE GitHub", href: project.links?.backendGithub },
    { label: "FE GitHub", href: project.links?.frontendGithub },
    { label: "Website", href: project.links?.website },
    { label: "Blog", href: project.links?.blog },
    { label: "PR", href: project.links?.pr },
  ].filter((link): link is { label: string; href: string } => !!link.href);

  return (
    <article>
      <Link
        href="/projects"
        className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
      >
        ← 프로젝트 목록
      </Link>

      <header className="mt-8">
        <p className="text-sm text-[var(--muted)]">{project.category}</p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--foreground)] md:text-4xl">
          {project.title}
        </h1>

        <p className="mt-3 text-lg text-[var(--muted)]">{project.subtitle}</p>

        {project.award && <AwardBadge award={project.award} />}

        <p className="mt-6 leading-8 text-[var(--foreground)]">
          {project.description}
        </p>

        {project.isPrivate && (
          <p className="mt-4 rounded-md bg-[var(--card-soft)] px-4 py-3 text-sm text-[var(--muted)]">
            NDA로 인해 서비스 상세 내용과 일부 구현 내용은 비공개입니다.
          </p>
        )}

        <dl className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)] text-sm">
          {meta.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-[5rem_1fr] gap-4 py-3"
            >
              <dt className="text-[var(--muted)]">{row.label}</dt>
              <dd className="leading-6 text-[var(--foreground)]">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>

        {links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 hover:opacity-70"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        )}
      </header>

      <div className="mt-16 space-y-16">
        <Section title="주요 성과">
          <ul className="space-y-3">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex gap-3 font-medium leading-7 text-[var(--foreground)]"
              >
                <span className="text-[var(--subtle)]">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        {project.problemSolving && project.problemSolving.length > 0 && (
          <Section title="문제 해결">
            <div className="space-y-12">
              {project.problemSolving.map((item, index) => (
                <CaseStudy key={item.title} index={index + 1} item={item} />
              ))}
            </div>
          </Section>
        )}

        {project.aiUsage && project.aiUsage.length > 0 && (
          <Section title="AI 활용">
            <BulletList items={project.aiUsage} />
          </Section>
        )}

        <Section title="내가 한 일">
          <BulletList items={project.contributions} />
        </Section>

        {!project.problemSolving && project.troubleshooting && (
          <Section title="트러블슈팅">
            <BulletList items={project.troubleshooting} />
          </Section>
        )}
      </div>
    </article>
  );
}

function CaseStudy({ index, item }: { index: number; item: ProblemSolving }) {
  const rows: { label: string; content: React.ReactNode }[] = [
    { label: "문제", content: item.problem },
    { label: "원인", content: item.cause },
    {
      label: "선택지",
      content: (
        <ul className="space-y-1">
          {item.options.map((option) => (
            <li key={option}>· {option}</li>
          ))}
        </ul>
      ),
    },
    { label: "결정", content: item.decision },
    { label: "결과", content: item.result },
  ];

  return (
    <div>
      <h3 className="flex items-baseline gap-3 text-lg font-semibold text-[var(--foreground)]">
        <span className="text-sm font-normal tabular-nums text-[var(--subtle)]">
          {String(index).padStart(2, "0")}
        </span>
        {item.title}
      </h3>

      <dl className="mt-5 space-y-4 border-l border-[var(--border)] pl-5">
        {rows.map((row) => (
          <div key={row.label} className="grid gap-1 md:grid-cols-[4rem_1fr]">
            <dt
              className={`text-sm ${
                row.label === "결과"
                  ? "font-semibold text-[var(--foreground)]"
                  : "text-[var(--muted)]"
              }`}
            >
              {row.label}
            </dt>
            <dd
              className={`leading-7 ${
                row.label === "결과"
                  ? "font-medium text-[var(--foreground)]"
                  : "text-[var(--muted)]"
              }`}
            >
              {row.content}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-7 text-[var(--muted)]">
          <span className="text-[var(--subtle)]">—</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="mb-6 border-b border-[var(--border)] pb-3 text-lg font-semibold text-[var(--foreground)]">
        {title}
      </h2>
      {children}
    </section>
  );
}
