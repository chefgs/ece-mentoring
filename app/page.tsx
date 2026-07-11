import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const highlights = [
  "Track selection for core, embedded, FPGA, VLSI, Edge AI, software, QA, and DevOps",
  "Step-by-step roadmap with fundamentals, projects, HR, aptitude, and mock prep",
  "30-day tracker, readiness score, and local progress saving",
  "AI mentor mock mode for practical and constructive feedback"
];

export default function Home() {
  return (
    <PageShell
      title="Prepare Smart. Explain Better. Crack Your First Engineering Interview."
      description="A practical interview preparation guide for ECE students entering core, embedded, FPGA, VLSI, or software roles."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Link href="/interview-roadmap">
          <Button size="lg" className="w-full">Start Interview Preparation</Button>
        </Link>
        <Link href="/select-career-track">
          <Button variant="outline" size="lg" className="w-full">Choose My Career Track</Button>
        </Link>
      </div>

      <div className="mt-6 grid gap-3">
        {highlights.map((item) => (
          <Card key={item}>
            <CardContent className="pt-4">{item}</CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100">
        <strong>AI Mentor Notice:</strong> This mentor provides constructive practice feedback and does not guarantee job placement.
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[
          ["Technical Question Bank", "/technical-question-bank"],
          ["HR Question Bank", "/hr-question-bank"],
          ["Project Explanation Builder", "/project-explanation-builder"],
          ["Self-Introduction Builder", "/self-introduction-builder"],
          ["Mock Interview", "/mock-interview"],
          ["Interview Readiness Dashboard", "/readiness-dashboard"]
        ].map(([label, href]) => (
          <Link key={href} href={href} className="rounded-xl border border-slate-200 bg-white p-4 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700">
            {label}
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
