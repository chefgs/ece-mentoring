import { PageShell } from "@/components/page-shell";

const steps = [
  ["Step 1: Understand the Target Role", ["Role responsibilities", "Required technical skills", "Common tools", "Typical rounds", "Entry-level expectations", "Common misconceptions"]],
  ["Step 2: Strengthen Fundamentals", ["FPGA/VLSI: digital logic, Verilog, CDC, testbenches, timing", "Embedded: C, pointers, interrupts, timers, protocols, RTOS", "Software: DSA, OOP, DBs, APIs, Git, Linux, testing"]],
  ["Step 3: Prepare Final-Year Project", ["Problem", "Reason", "Role", "Architecture", "Tools", "Challenges", "Testing", "Result", "Improvements", "Personal learning"]],
  ["Step 4: Build Self-Introduction", ["Name and degree", "Interest area", "Skills", "Project", "Experience", "Career goal", "Role fit in 45–90 seconds"]],
  ["Step 5: Practice Technical Questions", ["Question", "Difficulty", "Expected answer", "Common mistakes", "Follow-up", "Evaluation point"]],
  ["Step 6: Practice HR Questions", ["Tell me about yourself", "Strengths/weaknesses", "Career fit", "Conflict", "3-year vision", "Relocation"]],
  ["Step 7: Aptitude and Coding", ["Quant", "Logical", "Verbal", "Coding", "Debugging", "SQL basics"]],
  ["Step 8: Research Company", ["Products", "Industry", "JD", "Skills", "Recent updates", "Culture", "Interview process", "Why join"]],
  ["Step 9: Mock Interview", ["Select track + level", "One question at a time", "Immediate feedback", "Score clarity/correctness/confidence/structure", "Follow-up questions"]],
  ["Step 10: Interview-Day Preparation", ["Resume", "Project notes", "Portfolio", "GitHub", "Attire", "Connectivity checks", "Travel/rest plan"]]
] as const;

export default function InterviewRoadmap() {
  return (
    <PageShell title="Interview Preparation Roadmap" description="Follow this complete roadmap from role selection to interview-day execution.">
      <div className="space-y-4">
        {steps.map(([title, points]) => (
          <div key={title} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
            <h2 className="font-semibold">{title}</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-green-300 bg-green-50 p-4 text-sm dark:border-green-700 dark:bg-green-950/40">
        <strong>Core-to-Software Positioning:</strong> My ECE background gave me strong foundations in systems, logic, debugging, and low-level programming. I extended those skills through practical software projects and structured programming practice.
      </div>
      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-sm dark:border-slate-700 dark:bg-slate-800">
        <strong>Core Engineering Interview Guidance:</strong> Expect fundamentals, circuit reasoning, datasheet reading, debugging, protocol understanding, and strong project ownership. Explain how systems work instead of memorizing definitions.
      </div>
      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-sm dark:border-slate-700 dark:bg-slate-800">
        <strong>Software Interview Guidance:</strong> Focus on programming logic, DSA basics, OOP, SQL, APIs, Git, and communication. Prioritize clear and correct code before advanced optimization.
      </div>
    </PageShell>
  );
}
