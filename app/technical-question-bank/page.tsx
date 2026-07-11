"use client";

import { PageShell } from "@/components/page-shell";
import { technicalQuestions } from "@/lib/data";
import { useMemo, useState } from "react";

const tracks = ["All", ...new Set(technicalQuestions.map((item) => item.track))];
const levels = ["All", "Beginner", "Intermediate", "Advanced"];

export default function TechnicalQuestionBank() {
  const [track, setTrack] = useState("All");
  const [level, setLevel] = useState("All");

  const filtered = useMemo(
    () => technicalQuestions.filter((item) => (track === "All" || item.track === track) && (level === "All" || item.difficulty === level)),
    [level, track]
  );

  return (
    <PageShell title="Technical Question Bank" description={`Practice ${technicalQuestions.length}+ role-specific technical questions with sample answers.`}>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm">
          Track
          <select className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2 dark:border-slate-700 dark:bg-slate-800" value={track} onChange={(event) => setTrack(event.target.value)}>
            {tracks.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          Difficulty
          <select className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2 dark:border-slate-700 dark:bg-slate-800" value={level} onChange={(event) => setLevel(event.target.value)}>
            {levels.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 space-y-4">
        {filtered.map((item, index) => (
          <article key={`${item.track}-${index}`} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
            <div className="mb-2 text-xs text-slate-500">{item.track} • {item.difficulty}</div>
            <h2 className="font-semibold">Q: {item.question}</h2>
            <p className="mt-2 text-sm"><strong>Expected answer:</strong> {item.expectedAnswer}</p>
            <p className="mt-1 text-sm"><strong>Common mistake:</strong> {item.commonMistake}</p>
            <p className="mt-1 text-sm"><strong>Follow-up:</strong> {item.followUp}</p>
            <p className="mt-1 text-sm"><strong>Interviewer evaluates:</strong> {item.evaluationPoint}</p>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
