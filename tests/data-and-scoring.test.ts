import test from "node:test";
import assert from "node:assert/strict";
import { calculateReadiness } from "../lib/scoring.ts";
import { hrQuestions, technicalQuestions } from "../lib/data.ts";

test("question banks meet minimum counts", () => {
  assert.ok(technicalQuestions.length >= 50, "technical questions must be at least 50");
  assert.ok(hrQuestions.length >= 25, "HR questions must be at least 25");
});

test("readiness scoring identifies strengths and weaknesses", () => {
  const result = calculateReadiness({
    technicalFundamentals: 80,
    projectExplanation: 76,
    communication: 40,
    resumeQuality: 65,
    aptitude: 55,
    coding: 79,
    hrPreparation: 70,
    companyResearch: 58,
    mockInterviewPerformance: 62
  });

  assert.equal(result.overall, 65);
  assert.ok(result.strongAreas.includes("technicalFundamentals"));
  assert.ok(result.weakAreas.includes("communication"));
  assert.ok(result.recommendedNextActions.length > 0);
});
