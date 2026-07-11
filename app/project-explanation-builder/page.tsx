"use client";

import { PageShell } from "@/components/page-shell";
import { useState } from "react";

const prompts = [
  "What problem did you solve?",
  "Why did you choose this problem?",
  "What was your role?",
  "What architecture did you use?",
  "Which tools and technologies did you use?",
  "What challenges did you face?",
  "How did you test the project?",
  "What result did you achieve?",
  "What would you improve next?",
  "What did you personally learn?"
];

export default function ProjectExplanationBuilder() {
  const [answers, setAnswers] = useState<string[]>(Array(prompts.length).fill(""));
  const [error, setError] = useState("");

  const updateAnswer = (index: number, value: string) => {
    const next = [...answers];
    next[index] = value;
    setAnswers(next);
  };

  const allFilled = answers.every((item) => item.trim().length >= 8);

  const output = allFilled
    ? prompts.map((prompt, index) => `${index + 1}. ${prompt} ${answers[index]}`).join("\n")
    : "";

  return (
    <PageShell title="Project Explanation Builder" description="Generate a complete interview-ready project explanation in one structured format.">
      <div className="space-y-3">
        {prompts.map((prompt, index) => (
          <label className="block text-sm" key={prompt}>
            {index + 1}. {prompt}
            <textarea
              className="mt-1 min-h-20 w-full rounded-lg border border-slate-300 bg-white p-2 dark:border-slate-700 dark:bg-slate-800"
              value={answers[index]}
              onChange={(event) => {
                setError("");
                updateAnswer(index, event.target.value);
              }}
            />
          </label>
        ))}
      </div>
      <button
        type="button"
        className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-white dark:bg-slate-100 dark:text-slate-900"
        onClick={() => {
          if (!allFilled) {
            setError("Please add at least one meaningful sentence for all 10 sections.");
          }
        }}
      >
        Generate Explanation
      </button>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      {output && <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-4 text-sm dark:border-slate-700 dark:bg-slate-800">{output}</pre>}
    </PageShell>
  );
}
