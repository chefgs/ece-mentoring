"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["/", "Home"],
  ["/select-career-track", "Career Track"],
  ["/interview-roadmap", "Roadmap"],
  ["/technical-question-bank", "Technical Qs"],
  ["/hr-question-bank", "HR Qs"],
  ["/project-explanation-builder", "Project Builder"],
  ["/self-introduction-builder", "Intro Builder"],
  ["/resume-checklist", "Resume"],
  ["/mock-interview", "Mock"],
  ["/preparation-plan", "30-Day Plan"],
  ["/readiness-dashboard", "Readiness"],
  ["/interview-day-checklist", "Interview Day"]
] as const;

export function Navigation() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-700 dark:bg-slate-900/90">
      <nav className="mx-auto flex max-w-7xl flex-wrap gap-2 p-3 text-sm">
        {links.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            className={`rounded-full px-3 py-1 transition ${pathname === href ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900" : "bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700"}`}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
