export type ReadinessInput = {
  technicalFundamentals: number;
  projectExplanation: number;
  communication: number;
  resumeQuality: number;
  aptitude: number;
  coding: number;
  hrPreparation: number;
  companyResearch: number;
  mockInterviewPerformance: number;
};

export function calculateReadiness(input: ReadinessInput) {
  const values = Object.entries(input);
  const total = values.reduce((sum, [, value]) => sum + value, 0);
  const overall = Math.round(total / values.length);
  const strongAreas = values.filter(([, value]) => value >= 75).map(([key]) => key);
  const weakAreas = values.filter(([, value]) => value < 60).map(([key]) => key);

  const recommendedNextActions = weakAreas.length
    ? weakAreas.map((area) => `Improve ${humanize(area)} with focused weekly practice.`)
    : ["Maintain momentum with mock interviews and company-specific preparation."];

  return { overall, strongAreas, weakAreas, recommendedNextActions };
}

function humanize(value: string) {
  return value
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (char) => char.toUpperCase())
    .trim();
}
