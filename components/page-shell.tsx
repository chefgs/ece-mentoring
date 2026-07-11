import { ReactNode } from "react";

export function PageShell({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-7xl p-4 sm:p-6">
      <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">{description}</p>
      <section className="mt-6">{children}</section>
    </main>
  );
}
