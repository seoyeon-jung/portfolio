import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

const navItems = [
  { label: "Projects", href: "/projects", external: false },
  { label: "GitHub", href: "https://github.com/seoyeon-jung", external: true },
  { label: "Blog", href: "https://daydream-sy.tistory.com/", external: true },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-6">
        <Link
          href="/"
          className="text-[15px] font-semibold tracking-tight text-[var(--foreground)]"
        >
          정서연
        </Link>

        <div className="flex items-center gap-5">
          <nav className="flex items-center gap-5 text-sm text-[var(--muted)]">
            {navItems.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden transition-colors hover:text-[var(--foreground)] sm:inline"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="transition-colors hover:text-[var(--foreground)]"
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
