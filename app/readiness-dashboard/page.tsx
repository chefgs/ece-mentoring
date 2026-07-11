"use client";

import { PageShell } from "@/components/page-shell";
import { calculateReadiness, ReadinessInput } from "@/lib/scoring";
import { useState } from "react";

const fields: Array<[keyof ReadinessInput, string]> = [
  ["technicalFundamentals", "Technical fundamentals"],
  ["projectExplanation", "Project explanation"],
  ["communication", "Communication"],
  ["resumeQuality", "Resume quality"],
  ["aptitude", "Aptitude"],
  ["coding", "Coding"],
  ["hrPreparation", "HR preparation"],
  ["companyResearch", "Company research"],
  ["mockInterviewPerformance", "Mock interview performance"]
];

const baseInput: ReadinessInput = {
  technicalFundamentals: 50,
  projectExplanation: 50,
  communication: 50,
  resumeQuality: 50,
  aptitude: 50,
  coding: 50,
  hrPreparation: 50,
  companyResearch: 50,
  mockInterviewPerformance: 50
};

export default function ReadinessDashboard() {
  const [input, setInput] = useState<ReadinessInput>(baseInput);
  const result = calculateReadiness(input);

  return (
    <PageShell title="Interview Readiness Dashboard" description="Assess strong and weak areas and identify the next best actions.">
      <div className="grid gap-3 md:grid-cols-2">
        {fields.map(([key, label]) => (
          <label key={key} className="rounded-xl border border-slate-200 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-800">
            {label}: {input[key]}
            <input
              type="range"
              min={0}
              max={100}
              value={input[key]}
              onChange={(event) => setInput((prev) => ({ ...prev, [key]: Number(event.target.value) }))}
              className="mt-2 w-full"
            />
          </label>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
        <p className="text-lg font-semibold">Overall readiness score: {result.overall}/100</p>
        <p className="mt-2 text-sm"><strong>Strong areas:</strong> {result.strongAreas.length ? result.strongAreas.join(", ") : "None yet"}</p>
        <p className="mt-1 text-sm"><strong>Weak areas:</strong> {result.weakAreas.length ? result.weakAreas.join(", ") : "None"}</p>
        <div className="mt-3 text-sm">
          <strong>Recommended next actions:</strong>
          <ul className="mt-1 list-disc pl-5">
            {result.recommendedNextActions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </PageShell>
  );
}
