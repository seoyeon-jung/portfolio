import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { projects } from "@/data/projects";

// 대표 프로젝트 먼저, 그다음 Archive (projects.ts 순서를 따름)
const projectMenus = [
  ...projects.filter((project) => project.isFeatured),
  ...projects.filter((project) => !project.isFeatured),
].map((project) => ({ name: project.title, slug: project.slug }));

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <Link
          href="/"
          className="text-lg font-extrabold tracking-tight text-[var(--foreground)]"
        >
          seoyeon portfolio
        </Link>

        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-6 text-sm font-medium text-[var(--muted)] md:flex">
            <Link href="/" className="transition hover:text-[var(--primary)]">
              Home
            </Link>

            <div className="group relative">
              <Link
                href="/projects"
                className="inline-flex items-center gap-1 py-2 transition hover:text-[var(--primary)]"
              >
                Projects
                <span className="text-xs">⌄</span>
              </Link>

              <div className="invisible absolute right-0 top-full z-50 w-64 translate-y-2 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-2 opacity-0 shadow-xl transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                {projectMenus.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/projects/${item.slug}`}
                    className="block rounded-xl px-4 py-3 text-sm text-[var(--foreground)] transition hover:bg-[var(--card-soft)] hover:text-[var(--primary)]"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            <a
              href="https://github.com/seoyeon-jung"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[var(--primary)]"
            >
              GitHub
            </a>

            <a
              href="https://daydream-sy.tistory.com/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[var(--primary)]"
            >
              Blog
            </a>
          </nav>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
