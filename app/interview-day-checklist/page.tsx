"use client";

import { PageShell } from "@/components/page-shell";
import { useLocalStorageState } from "@/components/local-storage-state";
import { interviewDayChecklist } from "@/lib/data";

export default function InterviewDayChecklistPage() {
  const [done, setDone] = useLocalStorageState<Record<string, boolean>>("interview-day-checklist", {});

  const complete = interviewDayChecklist.filter((item) => done[item]).length;

  return (
    <PageShell title="Interview-Day Checklist" description="Use this list before every interview to avoid last-minute misses.">
      <p className="mb-4 text-sm font-semibold">Completed: {complete}/{interviewDayChecklist.length}</p>
      <ul className="space-y-2">
        {interviewDayChecklist.map((item) => (
          <li key={item} className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={Boolean(done[item])}
                onChange={() => setDone((prev) => ({ ...prev, [item]: !prev[item] }))}
              />
              {item}
            </label>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
