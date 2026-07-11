"use client";

import { PageShell } from "@/components/page-shell";
import { useState } from "react";

const checklist = [
  "One-page fresher resume",
  "Relevant technical skills only",
  "Projects with measurable outcomes",
  "No tool listing without practical exposure",
  "GitHub and LinkedIn links included",
  "Action-oriented project bullets",
  "No unnecessary personal details",
  "No generic career objective",
  "Tailored to target job description"
];

export default function ResumeChecklist() {
  const [solution, setSolution] = useState("");
  const [technologies, setTechnologies] = useState("");
  const [problem, setProblem] = useState("");
  const [result, setResult] = useState("");

  const generatedBullet =
    solution && technologies && problem && result
      ? `Built ${solution} using ${technologies} to solve ${problem}, achieving ${result}.`
      : "";

  return (
    <PageShell title="Resume Checklist" description="Use this checklist and bullet generator to improve fresher resume quality.">
      <ul className="list-disc space-y-2 pl-5">
        {checklist.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
        <h2 className="font-semibold">Project Bullet Generator</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <input placeholder="Solution" className="rounded-lg border border-slate-300 bg-white p-2 dark:border-slate-700 dark:bg-slate-900" value={solution} onChange={(event) => setSolution(event.target.value)} />
          <input placeholder="Technologies" className="rounded-lg border border-slate-300 bg-white p-2 dark:border-slate-700 dark:bg-slate-900" value={technologies} onChange={(event) => setTechnologies(event.target.value)} />
          <input placeholder="Problem solved" className="rounded-lg border border-slate-300 bg-white p-2 dark:border-slate-700 dark:bg-slate-900" value={problem} onChange={(event) => setProblem(event.target.value)} />
          <input placeholder="Measurable result" className="rounded-lg border border-slate-300 bg-white p-2 dark:border-slate-700 dark:bg-slate-900" value={result} onChange={(event) => setResult(event.target.value)} />
        </div>
        {generatedBullet && <p className="mt-4 rounded-lg bg-slate-100 p-3 text-sm dark:bg-slate-900">{generatedBullet}</p>}
      </div>
    </PageShell>
  );
}
