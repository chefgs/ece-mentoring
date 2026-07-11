"use client";

import { PageShell } from "@/components/page-shell";
import { useMemo, useState } from "react";

const fields = [
  "Name and degree",
  "Area of interest",
  "Key technical skills",
  "Final-year project",
  "Internship or practical experience",
  "Career goal",
  "Why you fit the role"
] as const;

export default function SelfIntroductionBuilder() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [error, setError] = useState("");

  const intro = useMemo(() => {
    const ordered = fields.map((field) => values[field]?.trim() ?? "");
    if (ordered.some((item) => item.length < 4)) {
      return "";
    }
    return `Hello, I am ${ordered[0]}. I am interested in ${ordered[1]}. My key strengths include ${ordered[2]}. In my final-year project, ${ordered[3]}. I also gained practical exposure through ${ordered[4]}. My career goal is ${ordered[5]}. I believe I fit this role because ${ordered[6]}.`;
  }, [values]);

  const estimatedSeconds = Math.round((intro.split(" ").filter(Boolean).length / 130) * 60);

  return (
    <PageShell title="Self-Introduction Builder" description="Create a focused 45–90 second introduction aligned to your target role.">
      <div className="space-y-3">
        {fields.map((field) => (
          <label key={field} className="block text-sm">
            {field}
            <input
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2 dark:border-slate-700 dark:bg-slate-800"
              value={values[field] ?? ""}
              onChange={(event) => {
                setError("");
                setValues((prev) => ({ ...prev, [field]: event.target.value }));
              }}
            />
          </label>
        ))}
      </div>
      <button
        className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-white dark:bg-slate-100 dark:text-slate-900"
        type="button"
        onClick={() => {
          if (!intro) {
            setError("Please fill every section with meaningful input to generate your introduction.");
          }
        }}
      >
        Build Introduction
      </button>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      {intro && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
          <p>{intro}</p>
          <p className={`mt-2 text-sm ${estimatedSeconds < 45 || estimatedSeconds > 90 ? "text-amber-600" : "text-green-600"}`}>
            Estimated duration: ~{estimatedSeconds}s ({estimatedSeconds < 45 || estimatedSeconds > 90 ? "adjust toward 45–90 seconds" : "good range"})
          </p>
        </div>
      )}
    </PageShell>
  );
}
