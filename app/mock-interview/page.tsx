"use client";

import { PageShell } from "@/components/page-shell";
import { careerTracks, hrQuestions, technicalQuestions } from "@/lib/data";
import { useMemo, useState } from "react";

const levels = ["Beginner", "Intermediate", "Advanced"] as const;

export default function MockInterview() {
  const [track, setTrack] = useState(careerTracks[0].name);
  const [level, setLevel] = useState<(typeof levels)[number]>("Beginner");
  const [round, setRound] = useState<"Technical" | "HR">("Technical");
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [mentorTask, setMentorTask] = useState("Review student answers");

  const questionPool = useMemo(
    () =>
      round === "Technical"
        ? technicalQuestions.filter((item) => item.track === track && item.difficulty === level).map((item) => item.question)
        : hrQuestions,
    [level, round, track]
  );

  const question = questionPool[index % Math.max(questionPool.length, 1)] ?? "No questions available for this configuration.";

  const score = useMemo(() => {
    const wordCount = answer.trim().split(/\s+/).filter(Boolean).length;
    const clarity = Math.min(100, wordCount * 2);
    const correctness = round === "Technical" ? Math.min(100, answer.includes("because") ? 82 : 68) : Math.min(100, answer.includes("example") ? 85 : 70);
    const confidence = Math.min(100, answer.length > 140 ? 80 : 60);
    const structure = Math.min(100, /first|then|finally/i.test(answer) ? 88 : 65);
    const overall = Math.round((clarity + correctness + confidence + structure) / 4);
    return { clarity, correctness, confidence, structure, overall };
  }, [answer, round]);

  const next = () => {
    setIndex((prev) => prev + 1);
    setAnswer("");
    setSubmitted(false);
  };

  const canSubmit = answer.trim().length >= 20;
  const mentorOutput =
    answer.trim().length < 10
      ? ""
      : `AI Mentor (${mentorTask}): Your response is a good start. Improve structure by opening with context, adding one specific implementation detail, and ending with measurable impact.`;

  return (
    <PageShell title="Mock Interview" description="Select role and level, answer one question at a time, get immediate actionable feedback.">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="text-sm">
          Career Track
          <select className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2 dark:border-slate-700 dark:bg-slate-800" value={track} onChange={(event) => { setTrack(event.target.value); setIndex(0); setAnswer(""); setSubmitted(false); }}>
            {careerTracks.map((item) => (
              <option key={item.id} value={item.name}>{item.name}</option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          Interview Level
          <select className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2 dark:border-slate-700 dark:bg-slate-800" value={level} onChange={(event) => { setLevel(event.target.value as (typeof levels)[number]); setIndex(0); setAnswer(""); setSubmitted(false); }}>
            {levels.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          Round
          <select className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2 dark:border-slate-700 dark:bg-slate-800" value={round} onChange={(event) => { setRound(event.target.value as "Technical" | "HR"); setIndex(0); setAnswer(""); setSubmitted(false); }}>
            <option>Technical</option>
            <option>HR</option>
          </select>
        </label>
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
        <p className="text-sm text-slate-500">Question {index + 1}</p>
        <h2 className="mt-1 font-semibold">{question}</h2>
      </div>

      <textarea
        value={answer}
        onChange={(event) => setAnswer(event.target.value)}
        className="mt-4 min-h-32 w-full rounded-xl border border-slate-300 bg-white p-3 dark:border-slate-700 dark:bg-slate-800"
        placeholder="Type your answer here..."
      />
      <div className="mt-3 flex flex-wrap gap-3">
        <button
          type="button"
          className="rounded-lg bg-slate-900 px-4 py-2 text-white disabled:opacity-50 dark:bg-slate-100 dark:text-slate-900"
          disabled={!canSubmit}
          onClick={() => setSubmitted(true)}
        >
          Submit Answer
        </button>
        <button type="button" className="rounded-lg border border-slate-300 px-4 py-2 dark:border-slate-700" onClick={next}>
          Next Question
        </button>
      </div>
      {!canSubmit && <p className="mt-2 text-sm text-red-600">Please enter at least 20 characters for meaningful feedback.</p>}

      {submitted && (
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {Object.entries(score).map(([key, value]) => (
            <div key={key} className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
              <p className="text-sm font-medium capitalize">{key}</p>
              <div className="mt-1 h-2 rounded-full bg-slate-200 dark:bg-slate-700">
                <div className="h-2 rounded-full bg-blue-500" style={{ width: `${value}%` }} />
              </div>
              <p className="mt-1 text-sm">{value}/100</p>
            </div>
          ))}
          <div className="rounded-xl border border-blue-300 bg-blue-50 p-3 text-sm dark:border-blue-700 dark:bg-blue-950/40 md:col-span-2">
            <strong>Suggested improvement:</strong> Start with a concise context, explain your approach with one concrete example, and end with measurable impact.
            <div className="mt-2"><strong>Follow-up:</strong> Can you explain one trade-off you made and why?</div>
          </div>
        </div>
      )}

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
        <h3 className="font-semibold">AI Interview Mentor (Mock Mode)</h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Constructive guidance only. This tool does not guarantee job placement.</p>
        <label className="mt-3 block text-sm">
          Mentor action
          <select
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2 dark:border-slate-700 dark:bg-slate-900"
            value={mentorTask}
            onChange={(event) => setMentorTask(event.target.value)}
          >
            <option>Generate role-specific interview questions</option>
            <option>Review student answers</option>
            <option>Improve self-introduction</option>
            <option>Review project explanations</option>
            <option>Create 30-day preparation plans</option>
            <option>Identify weak areas</option>
            <option>Suggest follow-up questions</option>
            <option>Convert rough answers into interview-ready responses</option>
          </select>
        </label>
        {mentorOutput && <p className="mt-3 rounded-lg bg-slate-100 p-3 text-sm dark:bg-slate-900">{mentorOutput}</p>}
      </div>
    </PageShell>
  );
}
