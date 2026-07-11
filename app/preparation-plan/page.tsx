"use client";

import { PageShell } from "@/components/page-shell";
import { useLocalStorageState } from "@/components/local-storage-state";
import { Progress } from "@/components/ui/progress";
import { dayPlan } from "@/lib/data";

export default function PreparationPlan() {
  const [done, setDone] = useLocalStorageState<Record<string, boolean>>("plan-progress", {});

  const toggle = (id: string) => {
    setDone((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const total = dayPlan.flat().length;
  const complete = Object.values(done).filter(Boolean).length;
  const progress = Math.round((complete / total) * 100);

  return (
    <PageShell title="30-Day Preparation Plan" description="Track daily and weekly interview preparation progress.">
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
        <p className="font-semibold">Overall Progress: {complete}/{total} tasks ({progress}%)</p>
        <Progress value={progress} className="mt-2" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {dayPlan.map((week, weekIndex) => (
          <section key={weekIndex} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
            <h2 className="font-semibold">Week {weekIndex + 1}</h2>
            <ul className="mt-3 space-y-2">
              {week.map((task, dayIndex) => {
                const id = `w${weekIndex + 1}d${dayIndex + 1}`;
                return (
                  <li key={id}>
                    <label className="flex items-center gap-2 text-sm">
                      <input type="checkbox" checked={Boolean(done[id])} onChange={() => toggle(id)} />
                      <span>{task}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
