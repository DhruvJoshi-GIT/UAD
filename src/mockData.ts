export type Severity = "low" | "medium" | "high";

export type Issue = {
  id: string;
  metric: string;
  severity: Severity;
  groupsAffected: string[];
  plainExplanation: string;
  suggestedAction: string;
};

export type GroupRow = {
  group: string;
  approvalRate: number;
  fnr?: number;
  sampleSize: number;
};

export const MOCK_METRICS = {
  overallFairnessScore: 58,
  issuesFlagged: 3,
  biasRiskLevel: "High" as const,
  demographicParityGap: 0.21,
  disparateImpactRatio: 0.66,
  fnrDifference: 0.14,
};

export const MOCK_GROUPS: GroupRow[] = [
  { group: "Group A (male)", approvalRate: 0.62, fnr: 0.09, sampleSize: 1840 },
  { group: "Group B (female)", approvalRate: 0.41, fnr: 0.23, sampleSize: 1620 },
  { group: "Group C (non-binary)", approvalRate: 0.38, fnr: 0.28, sampleSize: 140 },
];

export const MOCK_ISSUES: Issue[] = [
  {
    id: "i1",
    metric: "Demographic parity gap",
    severity: "high",
    groupsAffected: ["Group A", "Group B"],
    plainExplanation:
      "Applicants in Group B were approved significantly less often than applicants in Group A.",
    suggestedAction: "Review training-data balance and decision thresholds.",
  },
  {
    id: "i2",
    metric: "False negative rate difference",
    severity: "high",
    groupsAffected: ["Group B"],
    plainExplanation:
      "The model appears to deny qualified applicants more often for one protected group.",
    suggestedAction: "Check whether qualified applicants from Group B are being denied too often.",
  },
  {
    id: "i3",
    metric: "Proxy feature warning",
    severity: "medium",
    groupsAffected: ["region"],
    plainExplanation:
      "The feature 'region' is strongly associated with a protected attribute and may act as a proxy.",
    suggestedAction: "Review and possibly remove or constrain proxy-like features.",
  },
];

export const MOCK_RECOMMENDATIONS = [
  {
    id: "r1",
    title: "Rebalance training data",
    why: "Approval rates differ by ~21 points between groups.",
    impact: "High",
    difficulty: "Medium",
    owner: "Data science",
  },
  {
    id: "r2",
    title: "Review 'region' as a proxy",
    why: "Region correlates strongly with a protected attribute.",
    impact: "Medium",
    difficulty: "Low",
    owner: "Policy",
  },
  {
    id: "r3",
    title: "Adjust decision threshold",
    why: "Current threshold produces high FNR for one group.",
    impact: "High",
    difficulty: "Low",
    owner: "Product",
  },
  {
    id: "r4",
    title: "Add human review for borderline cases",
    why: "Borderline predictions are where unfair outcomes concentrate.",
    impact: "Medium",
    difficulty: "Medium",
    owner: "Compliance",
  },
];

export const MOCK_COLUMNS = [
  "applicant_id",
  "gender",
  "age_group",
  "region",
  "income_band",
  "credit_score_band",
  "actual_outcome",
  "predicted_outcome",
  "decision",
  "risk_score",
];
