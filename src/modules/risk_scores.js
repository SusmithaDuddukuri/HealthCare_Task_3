/** RiskScores domain service for VitaCare healthcare operations. */
export const RiskScoresFields = ["scoreId", "patientId", "model", "score", "riskLevel", "calculatedAt", "status"];
export const RiskScoresStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createRiskScores(input = {}) {
  const now = new Date().toISOString();
  return {
    scoreId: input.scoreId ?? null,
    patientId: input.patientId ?? null,
    model: input.model ?? null,
    score: input.score ?? null,
    riskLevel: input.riskLevel ?? null,
    calculatedAt: input.calculatedAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeRiskScores(record = {}) {
  const normalized = createRiskScores(record);
  if (typeof normalized.scoreId === "string") normalized.scoreId = normalized.scoreId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.model === "string") normalized.model = normalized.model.trim();
  if (typeof normalized.score === "string") normalized.score = normalized.score.trim();
  if (typeof normalized.riskLevel === "string") normalized.riskLevel = normalized.riskLevel.trim();
  if (typeof normalized.calculatedAt === "string") normalized.calculatedAt = normalized.calculatedAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateRiskScores(record = {}) {
  const errors = {};
  if (record.scoreId === null || record.scoreId === undefined || record.scoreId === "") errors.scoreId = "scoreId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.model === null || record.model === undefined || record.model === "") errors.model = "model is required";
  if (record.score === null || record.score === undefined || record.score === "") errors.score = "score is required";
  if (record.riskLevel === null || record.riskLevel === undefined || record.riskLevel === "") errors.riskLevel = "riskLevel is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleRiskScoresRecords = [
  {
    scoreId: "SCOREID-0001",
    patientId: "PATIENTID-0001",
    model: `model-$1`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$1`,
    calculatedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0002",
    patientId: "PATIENTID-0002",
    model: `model-$2`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$2`,
    calculatedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0003",
    patientId: "PATIENTID-0003",
    model: `model-$3`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$3`,
    calculatedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0004",
    patientId: "PATIENTID-0004",
    model: `model-$4`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$4`,
    calculatedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0005",
    patientId: "PATIENTID-0005",
    model: `model-$5`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$5`,
    calculatedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0006",
    patientId: "PATIENTID-0006",
    model: `model-$6`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$6`,
    calculatedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0007",
    patientId: "PATIENTID-0007",
    model: `model-$7`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$7`,
    calculatedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0008",
    patientId: "PATIENTID-0008",
    model: `model-$8`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$8`,
    calculatedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0009",
    patientId: "PATIENTID-0009",
    model: `model-$9`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$9`,
    calculatedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0010",
    patientId: "PATIENTID-0010",
    model: `model-$10`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$10`,
    calculatedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0011",
    patientId: "PATIENTID-0011",
    model: `model-$11`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$11`,
    calculatedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0012",
    patientId: "PATIENTID-0012",
    model: `model-$12`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$12`,
    calculatedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0013",
    patientId: "PATIENTID-0013",
    model: `model-$13`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$13`,
    calculatedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0014",
    patientId: "PATIENTID-0014",
    model: `model-$14`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$14`,
    calculatedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0015",
    patientId: "PATIENTID-0015",
    model: `model-$15`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$15`,
    calculatedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0016",
    patientId: "PATIENTID-0016",
    model: `model-$16`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$16`,
    calculatedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0017",
    patientId: "PATIENTID-0017",
    model: `model-$17`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$17`,
    calculatedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0018",
    patientId: "PATIENTID-0018",
    model: `model-$18`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$18`,
    calculatedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0019",
    patientId: "PATIENTID-0019",
    model: `model-$19`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$19`,
    calculatedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0020",
    patientId: "PATIENTID-0020",
    model: `model-$20`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$20`,
    calculatedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0021",
    patientId: "PATIENTID-0021",
    model: `model-$21`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$21`,
    calculatedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0022",
    patientId: "PATIENTID-0022",
    model: `model-$22`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$22`,
    calculatedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0023",
    patientId: "PATIENTID-0023",
    model: `model-$23`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$23`,
    calculatedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0024",
    patientId: "PATIENTID-0024",
    model: `model-$24`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$24`,
    calculatedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0025",
    patientId: "PATIENTID-0025",
    model: `model-$25`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$25`,
    calculatedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0026",
    patientId: "PATIENTID-0026",
    model: `model-$26`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$26`,
    calculatedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0027",
    patientId: "PATIENTID-0027",
    model: `model-$27`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$27`,
    calculatedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0028",
    patientId: "PATIENTID-0028",
    model: `model-$28`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$28`,
    calculatedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0029",
    patientId: "PATIENTID-0029",
    model: `model-$29`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$29`,
    calculatedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0030",
    patientId: "PATIENTID-0030",
    model: `model-$30`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$30`,
    calculatedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0031",
    patientId: "PATIENTID-0031",
    model: `model-$31`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$31`,
    calculatedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0032",
    patientId: "PATIENTID-0032",
    model: `model-$32`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$32`,
    calculatedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0033",
    patientId: "PATIENTID-0033",
    model: `model-$33`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$33`,
    calculatedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0034",
    patientId: "PATIENTID-0034",
    model: `model-$34`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$34`,
    calculatedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0035",
    patientId: "PATIENTID-0035",
    model: `model-$35`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$35`,
    calculatedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0036",
    patientId: "PATIENTID-0036",
    model: `model-$36`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$36`,
    calculatedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0037",
    patientId: "PATIENTID-0037",
    model: `model-$37`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$37`,
    calculatedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0038",
    patientId: "PATIENTID-0038",
    model: `model-$38`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$38`,
    calculatedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0039",
    patientId: "PATIENTID-0039",
    model: `model-$39`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$39`,
    calculatedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0040",
    patientId: "PATIENTID-0040",
    model: `model-$40`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$40`,
    calculatedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0041",
    patientId: "PATIENTID-0041",
    model: `model-$41`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$41`,
    calculatedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0042",
    patientId: "PATIENTID-0042",
    model: `model-$42`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$42`,
    calculatedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0043",
    patientId: "PATIENTID-0043",
    model: `model-$43`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$43`,
    calculatedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0044",
    patientId: "PATIENTID-0044",
    model: `model-$44`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$44`,
    calculatedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0045",
    patientId: "PATIENTID-0045",
    model: `model-$45`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$45`,
    calculatedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0046",
    patientId: "PATIENTID-0046",
    model: `model-$46`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$46`,
    calculatedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0047",
    patientId: "PATIENTID-0047",
    model: `model-$47`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$47`,
    calculatedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0048",
    patientId: "PATIENTID-0048",
    model: `model-$48`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$48`,
    calculatedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0049",
    patientId: "PATIENTID-0049",
    model: `model-$49`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$49`,
    calculatedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0050",
    patientId: "PATIENTID-0050",
    model: `model-$50`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$50`,
    calculatedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0051",
    patientId: "PATIENTID-0051",
    model: `model-$51`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$51`,
    calculatedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0052",
    patientId: "PATIENTID-0052",
    model: `model-$52`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$52`,
    calculatedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0053",
    patientId: "PATIENTID-0053",
    model: `model-$53`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$53`,
    calculatedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0054",
    patientId: "PATIENTID-0054",
    model: `model-$54`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$54`,
    calculatedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0055",
    patientId: "PATIENTID-0055",
    model: `model-$55`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$55`,
    calculatedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0056",
    patientId: "PATIENTID-0056",
    model: `model-$56`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$56`,
    calculatedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0057",
    patientId: "PATIENTID-0057",
    model: `model-$57`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$57`,
    calculatedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0058",
    patientId: "PATIENTID-0058",
    model: `model-$58`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$58`,
    calculatedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0059",
    patientId: "PATIENTID-0059",
    model: `model-$59`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$59`,
    calculatedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    scoreId: "SCOREID-0060",
    patientId: "PATIENTID-0060",
    model: `model-$60`,
    score: (i * 7) % 101,
    riskLevel: `riskLevel-$60`,
    calculatedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findRiskScoresById(records, id) {
  return records.find(record => record.scoreId === id) ?? null;
}
export function filterRiskScores(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchRiskScores(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortRiskScores(records, field = "scoreId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateRiskScores(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeRiskScores(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateRiskScores(records, id, patch = {}) {
  return records.map(record => record.scoreId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeRiskScores(records, id) {
  return records.filter(record => record.scoreId !== id);
}
export function upsertRiskScores(records, record) {
  const existing = findRiskScoresById(records, record.scoreId);
  return existing ? updateRiskScores(records, record.scoreId, record) : [...records, normalizeRiskScores(record)];
}
export function groupRiskScoresBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countRiskScoresBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupRiskScoresBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapRiskScoresToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.scoreId, label: String(record[labelField] ?? record.scoreId) }));
}
export function mergeRiskScoresLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.scoreId === record.scoreId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditRiskScoresChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateRiskScoresCompleteness(record = {}) {
  const required = ["scoreId", "patientId", "model", "score", "riskLevel"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1RiskScores(record = {}) {
  const score = [record.patientId, record.model].filter(Boolean).length;
  return { rule: "risk_scores-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2RiskScores(record = {}) {
  const score = [record.model, record.score].filter(Boolean).length;
  return { rule: "risk_scores-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3RiskScores(record = {}) {
  const score = [record.score, record.riskLevel].filter(Boolean).length;
  return { rule: "risk_scores-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4RiskScores(record = {}) {
  const score = [record.riskLevel, record.calculatedAt].filter(Boolean).length;
  return { rule: "risk_scores-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5RiskScores(record = {}) {
  const score = [record.calculatedAt, record.status].filter(Boolean).length;
  return { rule: "risk_scores-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6RiskScores(record = {}) {
  const score = [record.status, record.scoreId].filter(Boolean).length;
  return { rule: "risk_scores-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7RiskScores(record = {}) {
  const score = [record.scoreId, record.patientId].filter(Boolean).length;
  return { rule: "risk_scores-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8RiskScores(record = {}) {
  const score = [record.patientId, record.model].filter(Boolean).length;
  return { rule: "risk_scores-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9RiskScores(record = {}) {
  const score = [record.model, record.score].filter(Boolean).length;
  return { rule: "risk_scores-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10RiskScores(record = {}) {
  const score = [record.score, record.riskLevel].filter(Boolean).length;
  return { rule: "risk_scores-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11RiskScores(record = {}) {
  const score = [record.riskLevel, record.calculatedAt].filter(Boolean).length;
  return { rule: "risk_scores-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12RiskScores(record = {}) {
  const score = [record.calculatedAt, record.status].filter(Boolean).length;
  return { rule: "risk_scores-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
