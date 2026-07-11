export type CareerTrack = {
  id: string;
  name: string;
  description: string;
  prepPlan: string[];
};

export type QAItem = {
  track: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  question: string;
  expectedAnswer: string;
  commonMistake: string;
  followUp: string;
  evaluationPoint: string;
};

export const careerTracks: CareerTrack[] = [
  {
    id: "fpga",
    name: "FPGA and Digital Design",
    description: "Design and verify digital hardware using HDL and timing-aware workflows.",
    prepPlan: ["Master digital logic", "Write Verilog/SystemVerilog", "Build FSM and testbench", "Practice timing closure and CDC"]
  },
  {
    id: "embedded",
    name: "Embedded Systems",
    description: "Build firmware for microcontrollers with strong debugging and protocol skills.",
    prepPlan: ["Revise C and pointers", "Practice MCU peripherals", "Study RTOS basics", "Debug real embedded scenarios"]
  },
  {
    id: "vlsi",
    name: "VLSI",
    description: "Understand RTL-to-GDS basics, timing, verification, and semiconductor workflows.",
    prepPlan: ["Digital design fundamentals", "Timing and constraints", "Synthesis flow", "Verification and STA practice"]
  },
  {
    id: "core",
    name: "Electronics Core",
    description: "Prepare for circuits, communication, control, and practical lab problem solving.",
    prepPlan: ["Revise analog and digital circuits", "Practice problem solving", "Read datasheets", "Explain hardware debugging approach"]
  },
  {
    id: "edge-ai",
    name: "Edge AI",
    description: "Build and deploy ML models on constrained hardware for low-latency applications.",
    prepPlan: ["Learn ML basics", "Model optimization", "Deployment on edge boards", "Measure latency and power"]
  },
  {
    id: "software",
    name: "Software Development",
    description: "Build coding, data structures, APIs, and project communication readiness.",
    prepPlan: ["DSA and coding practice", "Build API project", "SQL and Git revision", "Mock coding interviews"]
  },
  {
    id: "qa",
    name: "Testing and Automation",
    description: "Develop test design, automation scripting, and quality engineering fundamentals.",
    prepPlan: ["Testing fundamentals", "Write automation scripts", "API and UI testing", "Bug reporting and triage"]
  },
  {
    id: "devops",
    name: "DevOps and Cloud",
    description: "Learn CI/CD, containers, cloud basics, observability, and release reliability.",
    prepPlan: ["Linux + networking basics", "GitHub Actions CI/CD", "Docker fundamentals", "Cloud deployment practice"]
  }
];

const technicalTemplates = [
  {
    difficulty: "Beginner" as const,
    question: "Explain {topic} with a simple example.",
    expectedAnswer: "Define the concept clearly, then walk through a practical example and expected behavior.",
    commonMistake: "Giving only a textbook definition without example.",
    followUp: "How would you debug issues related to {topic}?",
    evaluationPoint: "Concept clarity and communication structure."
  },
  {
    difficulty: "Intermediate" as const,
    question: "What trade-offs do you consider while implementing {topic}?",
    expectedAnswer: "Discuss performance, reliability, maintainability, and constraints relevant to the role.",
    commonMistake: "Ignoring constraints like memory, timing, or scalability.",
    followUp: "What metric would you monitor to validate your design?",
    evaluationPoint: "Engineering judgment and decision quality."
  },
  {
    difficulty: "Advanced" as const,
    question: "Describe a failure scenario in {topic} and how you would resolve it.",
    expectedAnswer: "Provide root-cause analysis steps, isolation strategy, fix, and validation plan.",
    commonMistake: "Jumping to fixes without structured diagnosis.",
    followUp: "How would you prevent the same issue from recurring?",
    evaluationPoint: "Debugging depth and ownership mindset."
  },
  {
    difficulty: "Intermediate" as const,
    question: "How does {topic} impact interview-level project design decisions?",
    expectedAnswer: "Connect fundamentals to architecture choices and implementation constraints.",
    commonMistake: "Treating fundamentals and projects as unrelated.",
    followUp: "Show one design change you made because of this understanding.",
    evaluationPoint: "Ability to connect theory with real projects."
  },
  {
    difficulty: "Beginner" as const,
    question: "What are common interview questions around {topic} and expected depth for freshers?",
    expectedAnswer: "Outline beginner-friendly core points and a concise explanation strategy.",
    commonMistake: "Overcomplicating instead of mastering basics.",
    followUp: "Can you explain it in under 45 seconds?",
    evaluationPoint: "Interview readiness and concise explanation."
  },
  {
    difficulty: "Advanced" as const,
    question: "How would you test and validate an implementation of {topic}?",
    expectedAnswer: "List test strategy, edge cases, expected outputs, and measurable acceptance criteria.",
    commonMistake: "Only testing happy-path behavior.",
    followUp: "What bug escaped in your first version and what did you learn?",
    evaluationPoint: "Testing discipline and quality mindset."
  },
  {
    difficulty: "Intermediate" as const,
    question: "Where does {topic} appear in your final-year project and what did you personally implement?",
    expectedAnswer: "Describe your ownership, module behavior, tools used, and measurable result.",
    commonMistake: "Describing team effort without own contribution.",
    followUp: "If you had one more month, how would you improve it?",
    evaluationPoint: "Project ownership and practical impact."
  }
];

const trackTopics: Record<string, string[]> = {
  "FPGA and Digital Design": ["finite-state machines", "setup/hold timing", "clock-domain crossing", "testbench design", "synthesis constraints", "combinational vs sequential logic", "SystemVerilog interfaces"],
  "Embedded Systems": ["interrupt handling", "UART/SPI/I2C protocols", "memory management in C", "RTOS scheduling", "embedded Linux boot flow", "timer peripherals", "firmware debugging"],
  "VLSI": ["static timing analysis", "synthesis optimization", "power/performance/area trade-offs", "verification planning", "timing constraints", "clock tree considerations", "DFT basics"],
  "Electronics Core": ["op-amp circuits", "signal conditioning", "communication protocols", "datasheet interpretation", "power electronics basics", "control systems response", "hardware fault isolation"],
  "Edge AI": ["model quantization", "latency optimization", "on-device inference", "data pipeline design", "sensor fusion", "model accuracy trade-offs", "resource-constrained deployment"],
  "Software Development": ["time complexity analysis", "hashing and collisions", "REST API design", "database indexing", "Git workflows", "testing strategies", "basic system design"],
  "Testing and Automation": ["test case design", "API test automation", "UI automation stability", "test pyramid", "defect triage", "regression strategy", "quality metrics"],
  "DevOps and Cloud": ["CI/CD pipelines", "containerization", "cloud deployment", "infrastructure monitoring", "incident response", "environment configuration", "release rollback strategy"]
};

export const technicalQuestions: QAItem[] = Object.entries(trackTopics).flatMap(([track, topics]) =>
  topics.map((topic, index) => {
    const template = technicalTemplates[index % technicalTemplates.length];
    return {
      track,
      difficulty: template.difficulty,
      question: template.question.replaceAll("{topic}", topic),
      expectedAnswer: template.expectedAnswer,
      commonMistake: template.commonMistake,
      followUp: template.followUp.replaceAll("{topic}", topic),
      evaluationPoint: template.evaluationPoint
    };
  })
);

export const hrQuestions = [
  "Tell me about yourself.",
  "Why should we hire you?",
  "What are your strengths?",
  "What is your weakness?",
  "Why did you choose ECE?",
  "Why are you moving into software?",
  "Why do you want a core engineering role?",
  "Explain a failure or challenge you faced.",
  "Describe a team conflict and how you handled it.",
  "Where do you see yourself in three years?",
  "Are you willing to relocate?",
  "What do you know about our company?",
  "What motivates you to perform under pressure?",
  "Describe a time you learned a new tool quickly.",
  "How do you prioritize when deadlines overlap?",
  "What type of work environment helps you perform best?",
  "How do you handle feedback from mentors?",
  "Tell us about a time you took initiative.",
  "What makes your final-year project meaningful?",
  "How do you keep your technical skills updated?",
  "What is one decision you would change in your project?",
  "How do you ensure clear communication in a team?",
  "What does success in your first job look like?",
  "How do you approach unfamiliar technical problems?",
  "Do you have any questions for us?"
];

export const dayPlan = [
  ["Select target role", "Review core fundamentals", "Draft self-introduction", "Update resume headline", "Project architecture summary", "Practice 3 technical questions", "Weekly review"],
  ["Practice technical Q&A", "Solve aptitude set", "Improve project explanation", "Company research: 2 companies", "Coding/debugging round", "Mock HR answers", "Weekly review"],
  ["Attend mock interview 1", "Fix weak fundamentals", "Practice HR questions", "Record and review answers", "Attend mock interview 2", "Refine resume bullets", "Weekly review"],
  ["Full interview simulation", "Company-specific prep", "Resume final revision", "Project defense practice", "Final HR rehearsal", "Confidence and mindset review", "Interview-day checklist prep"]
];

export const interviewDayChecklist = [
  "Resume copies",
  "Project notes",
  "Portfolio links",
  "GitHub profile",
  "Formal attire",
  "Internet and audio check",
  "Company research",
  "Questions for interviewer",
  "Travel planning",
  "Rest and preparation"
];
