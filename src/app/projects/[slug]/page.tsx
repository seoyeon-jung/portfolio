import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/data/projects";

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

  return (
    <article className="space-y-10">
      <Link href="/projects" className="text-sm font-semibold underline">
        ← 프로젝트 목록으로
      </Link>

      <header className="rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-neutral-500">
          {project.category}
        </p>
        <h1 className="text-4xl font-extrabold">{project.title}</h1>
        <p className="mt-3 text-xl text-neutral-700">{project.subtitle}</p>
        <p className="mt-6 max-w-3xl leading-7 text-neutral-700">
          {project.description}
        </p>

        {project.isPrivate && (
          <p className="mt-4 rounded-2xl bg-neutral-100 p-4 text-sm text-neutral-700">
            NDA로 인해 서비스 상세 내용과 일부 구현 내용은 비공개입니다.
          </p>
        )}

        <div className="mt-6 grid gap-3 text-sm text-neutral-700 md:grid-cols-3">
          <p>
            <span className="font-semibold text-neutral-950">기간</span>
            <br />
            {project.period}
          </p>
          <p>
            <span className="font-semibold text-neutral-950">역할</span>
            <br />
            {project.role}
          </p>
          {project.team && (
            <p>
              <span className="font-semibold text-neutral-950">팀 구성</span>
              <br />
              {project.team}
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-neutral-100 px-3 py-1 text-sm text-neutral-700"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.links && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.github && (
              <ExternalLink href={project.links.github}>GitHub</ExternalLink>
            )}
            {project.links.backendGithub && (
              <ExternalLink href={project.links.backendGithub}>
                BE GitHub
              </ExternalLink>
            )}
            {project.links.frontendGithub && (
              <ExternalLink href={project.links.frontendGithub}>
                FE GitHub
              </ExternalLink>
            )}
            {project.links.website && (
              <ExternalLink href={project.links.website}>Website</ExternalLink>
            )}
            {project.links.blog && (
              <ExternalLink href={project.links.blog}>Blog</ExternalLink>
            )}
            {project.links.pr && (
              <ExternalLink href={project.links.pr}>PR</ExternalLink>
            )}
          </div>
        )}
      </header>

      <Section title="주요 성과">
        <ul className="space-y-3">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="rounded-2xl border border-neutral-200 bg-white p-4 text-neutral-700"
            >
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="내가 한 일">
        <ul className="space-y-3">
          {project.contributions.map((item) => (
            <li key={item} className="leading-7 text-neutral-700">
              • {item}
            </li>
          ))}
        </ul>
      </Section>

      {project.troubleshooting && (
        <Section title="트러블슈팅">
          <ul className="space-y-3">
            {project.troubleshooting.map((item) => (
              <li key={item} className="leading-7 text-neutral-700">
                • {item}
              </li>
            ))}
          </ul>
        </Section>
      )}
    </article>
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
    <section className="rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm">
      <h2 className="mb-5 text-2xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold hover:bg-neutral-50"
    >
      {children}
    </a>
  );
}
