import { PageShell } from "@/components/page-shell";
import { hrQuestions } from "@/lib/data";

export default function HRQuestionBank() {
  return (
    <PageShell title="HR Question Bank" description={`Practice ${hrQuestions.length}+ high-frequency HR interview questions.`}>
      <div className="grid gap-3 md:grid-cols-2">
        {hrQuestions.map((question) => (
          <article key={question} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
            <h2 className="font-semibold">{question}</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Tip: Use STAR structure (Situation, Task, Action, Result) where relevant and keep your response concise.</p>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
