/** PatientSurveys domain service for VitaCare healthcare operations. */
export const PatientSurveysFields = ["surveyId", "patientId", "surveyType", "score", "completedAt", "channel", "status"];
export const PatientSurveysStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createPatientSurveys(input = {}) {
  const now = new Date().toISOString();
  return {
    surveyId: input.surveyId ?? null,
    patientId: input.patientId ?? null,
    surveyType: input.surveyType ?? null,
    score: input.score ?? null,
    completedAt: input.completedAt ?? null,
    channel: input.channel ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizePatientSurveys(record = {}) {
  const normalized = createPatientSurveys(record);
  if (typeof normalized.surveyId === "string") normalized.surveyId = normalized.surveyId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.surveyType === "string") normalized.surveyType = normalized.surveyType.trim();
  if (typeof normalized.score === "string") normalized.score = normalized.score.trim();
  if (typeof normalized.completedAt === "string") normalized.completedAt = normalized.completedAt.trim();
  if (typeof normalized.channel === "string") normalized.channel = normalized.channel.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validatePatientSurveys(record = {}) {
  const errors = {};
  if (record.surveyId === null || record.surveyId === undefined || record.surveyId === "") errors.surveyId = "surveyId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.surveyType === null || record.surveyType === undefined || record.surveyType === "") errors.surveyType = "surveyType is required";
  if (record.score === null || record.score === undefined || record.score === "") errors.score = "score is required";
  if (record.completedAt === null || record.completedAt === undefined || record.completedAt === "") errors.completedAt = "completedAt is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const samplePatientSurveysRecords = [
  {
    surveyId: "SURVEYID-0001",
    patientId: "PATIENTID-0001",
    surveyType: `surveyType-$1`,
    score: (i * 7) % 101,
    completedAt: "2026-09-02",
    channel: `channel-$1`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0002",
    patientId: "PATIENTID-0002",
    surveyType: `surveyType-$2`,
    score: (i * 7) % 101,
    completedAt: "2026-09-03",
    channel: `channel-$2`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0003",
    patientId: "PATIENTID-0003",
    surveyType: `surveyType-$3`,
    score: (i * 7) % 101,
    completedAt: "2026-09-04",
    channel: `channel-$3`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0004",
    patientId: "PATIENTID-0004",
    surveyType: `surveyType-$4`,
    score: (i * 7) % 101,
    completedAt: "2026-09-05",
    channel: `channel-$4`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0005",
    patientId: "PATIENTID-0005",
    surveyType: `surveyType-$5`,
    score: (i * 7) % 101,
    completedAt: "2026-09-06",
    channel: `channel-$5`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0006",
    patientId: "PATIENTID-0006",
    surveyType: `surveyType-$6`,
    score: (i * 7) % 101,
    completedAt: "2026-09-07",
    channel: `channel-$6`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0007",
    patientId: "PATIENTID-0007",
    surveyType: `surveyType-$7`,
    score: (i * 7) % 101,
    completedAt: "2026-09-08",
    channel: `channel-$7`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0008",
    patientId: "PATIENTID-0008",
    surveyType: `surveyType-$8`,
    score: (i * 7) % 101,
    completedAt: "2026-09-09",
    channel: `channel-$8`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0009",
    patientId: "PATIENTID-0009",
    surveyType: `surveyType-$9`,
    score: (i * 7) % 101,
    completedAt: "2026-09-10",
    channel: `channel-$9`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0010",
    patientId: "PATIENTID-0010",
    surveyType: `surveyType-$10`,
    score: (i * 7) % 101,
    completedAt: "2026-09-11",
    channel: `channel-$10`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0011",
    patientId: "PATIENTID-0011",
    surveyType: `surveyType-$11`,
    score: (i * 7) % 101,
    completedAt: "2026-09-12",
    channel: `channel-$11`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0012",
    patientId: "PATIENTID-0012",
    surveyType: `surveyType-$12`,
    score: (i * 7) % 101,
    completedAt: "2026-09-13",
    channel: `channel-$12`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0013",
    patientId: "PATIENTID-0013",
    surveyType: `surveyType-$13`,
    score: (i * 7) % 101,
    completedAt: "2026-09-14",
    channel: `channel-$13`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0014",
    patientId: "PATIENTID-0014",
    surveyType: `surveyType-$14`,
    score: (i * 7) % 101,
    completedAt: "2026-09-15",
    channel: `channel-$14`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0015",
    patientId: "PATIENTID-0015",
    surveyType: `surveyType-$15`,
    score: (i * 7) % 101,
    completedAt: "2026-09-16",
    channel: `channel-$15`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0016",
    patientId: "PATIENTID-0016",
    surveyType: `surveyType-$16`,
    score: (i * 7) % 101,
    completedAt: "2026-09-17",
    channel: `channel-$16`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0017",
    patientId: "PATIENTID-0017",
    surveyType: `surveyType-$17`,
    score: (i * 7) % 101,
    completedAt: "2026-09-18",
    channel: `channel-$17`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0018",
    patientId: "PATIENTID-0018",
    surveyType: `surveyType-$18`,
    score: (i * 7) % 101,
    completedAt: "2026-09-19",
    channel: `channel-$18`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0019",
    patientId: "PATIENTID-0019",
    surveyType: `surveyType-$19`,
    score: (i * 7) % 101,
    completedAt: "2026-09-20",
    channel: `channel-$19`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0020",
    patientId: "PATIENTID-0020",
    surveyType: `surveyType-$20`,
    score: (i * 7) % 101,
    completedAt: "2026-09-21",
    channel: `channel-$20`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0021",
    patientId: "PATIENTID-0021",
    surveyType: `surveyType-$21`,
    score: (i * 7) % 101,
    completedAt: "2026-09-22",
    channel: `channel-$21`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0022",
    patientId: "PATIENTID-0022",
    surveyType: `surveyType-$22`,
    score: (i * 7) % 101,
    completedAt: "2026-09-23",
    channel: `channel-$22`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0023",
    patientId: "PATIENTID-0023",
    surveyType: `surveyType-$23`,
    score: (i * 7) % 101,
    completedAt: "2026-09-24",
    channel: `channel-$23`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0024",
    patientId: "PATIENTID-0024",
    surveyType: `surveyType-$24`,
    score: (i * 7) % 101,
    completedAt: "2026-09-25",
    channel: `channel-$24`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0025",
    patientId: "PATIENTID-0025",
    surveyType: `surveyType-$25`,
    score: (i * 7) % 101,
    completedAt: "2026-09-26",
    channel: `channel-$25`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0026",
    patientId: "PATIENTID-0026",
    surveyType: `surveyType-$26`,
    score: (i * 7) % 101,
    completedAt: "2026-09-27",
    channel: `channel-$26`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0027",
    patientId: "PATIENTID-0027",
    surveyType: `surveyType-$27`,
    score: (i * 7) % 101,
    completedAt: "2026-09-28",
    channel: `channel-$27`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0028",
    patientId: "PATIENTID-0028",
    surveyType: `surveyType-$28`,
    score: (i * 7) % 101,
    completedAt: "2026-09-01",
    channel: `channel-$28`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0029",
    patientId: "PATIENTID-0029",
    surveyType: `surveyType-$29`,
    score: (i * 7) % 101,
    completedAt: "2026-09-02",
    channel: `channel-$29`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0030",
    patientId: "PATIENTID-0030",
    surveyType: `surveyType-$30`,
    score: (i * 7) % 101,
    completedAt: "2026-09-03",
    channel: `channel-$30`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0031",
    patientId: "PATIENTID-0031",
    surveyType: `surveyType-$31`,
    score: (i * 7) % 101,
    completedAt: "2026-09-04",
    channel: `channel-$31`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0032",
    patientId: "PATIENTID-0032",
    surveyType: `surveyType-$32`,
    score: (i * 7) % 101,
    completedAt: "2026-09-05",
    channel: `channel-$32`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0033",
    patientId: "PATIENTID-0033",
    surveyType: `surveyType-$33`,
    score: (i * 7) % 101,
    completedAt: "2026-09-06",
    channel: `channel-$33`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0034",
    patientId: "PATIENTID-0034",
    surveyType: `surveyType-$34`,
    score: (i * 7) % 101,
    completedAt: "2026-09-07",
    channel: `channel-$34`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0035",
    patientId: "PATIENTID-0035",
    surveyType: `surveyType-$35`,
    score: (i * 7) % 101,
    completedAt: "2026-09-08",
    channel: `channel-$35`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0036",
    patientId: "PATIENTID-0036",
    surveyType: `surveyType-$36`,
    score: (i * 7) % 101,
    completedAt: "2026-09-09",
    channel: `channel-$36`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0037",
    patientId: "PATIENTID-0037",
    surveyType: `surveyType-$37`,
    score: (i * 7) % 101,
    completedAt: "2026-09-10",
    channel: `channel-$37`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0038",
    patientId: "PATIENTID-0038",
    surveyType: `surveyType-$38`,
    score: (i * 7) % 101,
    completedAt: "2026-09-11",
    channel: `channel-$38`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0039",
    patientId: "PATIENTID-0039",
    surveyType: `surveyType-$39`,
    score: (i * 7) % 101,
    completedAt: "2026-09-12",
    channel: `channel-$39`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0040",
    patientId: "PATIENTID-0040",
    surveyType: `surveyType-$40`,
    score: (i * 7) % 101,
    completedAt: "2026-09-13",
    channel: `channel-$40`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0041",
    patientId: "PATIENTID-0041",
    surveyType: `surveyType-$41`,
    score: (i * 7) % 101,
    completedAt: "2026-09-14",
    channel: `channel-$41`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0042",
    patientId: "PATIENTID-0042",
    surveyType: `surveyType-$42`,
    score: (i * 7) % 101,
    completedAt: "2026-09-15",
    channel: `channel-$42`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0043",
    patientId: "PATIENTID-0043",
    surveyType: `surveyType-$43`,
    score: (i * 7) % 101,
    completedAt: "2026-09-16",
    channel: `channel-$43`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0044",
    patientId: "PATIENTID-0044",
    surveyType: `surveyType-$44`,
    score: (i * 7) % 101,
    completedAt: "2026-09-17",
    channel: `channel-$44`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0045",
    patientId: "PATIENTID-0045",
    surveyType: `surveyType-$45`,
    score: (i * 7) % 101,
    completedAt: "2026-09-18",
    channel: `channel-$45`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0046",
    patientId: "PATIENTID-0046",
    surveyType: `surveyType-$46`,
    score: (i * 7) % 101,
    completedAt: "2026-09-19",
    channel: `channel-$46`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0047",
    patientId: "PATIENTID-0047",
    surveyType: `surveyType-$47`,
    score: (i * 7) % 101,
    completedAt: "2026-09-20",
    channel: `channel-$47`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0048",
    patientId: "PATIENTID-0048",
    surveyType: `surveyType-$48`,
    score: (i * 7) % 101,
    completedAt: "2026-09-21",
    channel: `channel-$48`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0049",
    patientId: "PATIENTID-0049",
    surveyType: `surveyType-$49`,
    score: (i * 7) % 101,
    completedAt: "2026-09-22",
    channel: `channel-$49`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0050",
    patientId: "PATIENTID-0050",
    surveyType: `surveyType-$50`,
    score: (i * 7) % 101,
    completedAt: "2026-09-23",
    channel: `channel-$50`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0051",
    patientId: "PATIENTID-0051",
    surveyType: `surveyType-$51`,
    score: (i * 7) % 101,
    completedAt: "2026-09-24",
    channel: `channel-$51`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0052",
    patientId: "PATIENTID-0052",
    surveyType: `surveyType-$52`,
    score: (i * 7) % 101,
    completedAt: "2026-09-25",
    channel: `channel-$52`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0053",
    patientId: "PATIENTID-0053",
    surveyType: `surveyType-$53`,
    score: (i * 7) % 101,
    completedAt: "2026-09-26",
    channel: `channel-$53`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0054",
    patientId: "PATIENTID-0054",
    surveyType: `surveyType-$54`,
    score: (i * 7) % 101,
    completedAt: "2026-09-27",
    channel: `channel-$54`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0055",
    patientId: "PATIENTID-0055",
    surveyType: `surveyType-$55`,
    score: (i * 7) % 101,
    completedAt: "2026-09-28",
    channel: `channel-$55`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0056",
    patientId: "PATIENTID-0056",
    surveyType: `surveyType-$56`,
    score: (i * 7) % 101,
    completedAt: "2026-09-01",
    channel: `channel-$56`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0057",
    patientId: "PATIENTID-0057",
    surveyType: `surveyType-$57`,
    score: (i * 7) % 101,
    completedAt: "2026-09-02",
    channel: `channel-$57`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0058",
    patientId: "PATIENTID-0058",
    surveyType: `surveyType-$58`,
    score: (i * 7) % 101,
    completedAt: "2026-09-03",
    channel: `channel-$58`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0059",
    patientId: "PATIENTID-0059",
    surveyType: `surveyType-$59`,
    score: (i * 7) % 101,
    completedAt: "2026-09-04",
    channel: `channel-$59`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    surveyId: "SURVEYID-0060",
    patientId: "PATIENTID-0060",
    surveyType: `surveyType-$60`,
    score: (i * 7) % 101,
    completedAt: "2026-09-05",
    channel: `channel-$60`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findPatientSurveysById(records, id) {
  return records.find(record => record.surveyId === id) ?? null;
}
export function filterPatientSurveys(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchPatientSurveys(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortPatientSurveys(records, field = "surveyId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginatePatientSurveys(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizePatientSurveys(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updatePatientSurveys(records, id, patch = {}) {
  return records.map(record => record.surveyId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removePatientSurveys(records, id) {
  return records.filter(record => record.surveyId !== id);
}
export function upsertPatientSurveys(records, record) {
  const existing = findPatientSurveysById(records, record.surveyId);
  return existing ? updatePatientSurveys(records, record.surveyId, record) : [...records, normalizePatientSurveys(record)];
}
export function groupPatientSurveysBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countPatientSurveysBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupPatientSurveysBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapPatientSurveysToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.surveyId, label: String(record[labelField] ?? record.surveyId) }));
}
export function mergePatientSurveysLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.surveyId === record.surveyId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditPatientSurveysChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculatePatientSurveysCompleteness(record = {}) {
  const required = ["surveyId", "patientId", "surveyType", "score", "completedAt"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1PatientSurveys(record = {}) {
  const score = [record.patientId, record.surveyType].filter(Boolean).length;
  return { rule: "patient_surveys-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2PatientSurveys(record = {}) {
  const score = [record.surveyType, record.score].filter(Boolean).length;
  return { rule: "patient_surveys-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3PatientSurveys(record = {}) {
  const score = [record.score, record.completedAt].filter(Boolean).length;
  return { rule: "patient_surveys-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4PatientSurveys(record = {}) {
  const score = [record.completedAt, record.channel].filter(Boolean).length;
  return { rule: "patient_surveys-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5PatientSurveys(record = {}) {
  const score = [record.channel, record.status].filter(Boolean).length;
  return { rule: "patient_surveys-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6PatientSurveys(record = {}) {
  const score = [record.status, record.surveyId].filter(Boolean).length;
  return { rule: "patient_surveys-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7PatientSurveys(record = {}) {
  const score = [record.surveyId, record.patientId].filter(Boolean).length;
  return { rule: "patient_surveys-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8PatientSurveys(record = {}) {
  const score = [record.patientId, record.surveyType].filter(Boolean).length;
  return { rule: "patient_surveys-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9PatientSurveys(record = {}) {
  const score = [record.surveyType, record.score].filter(Boolean).length;
  return { rule: "patient_surveys-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10PatientSurveys(record = {}) {
  const score = [record.score, record.completedAt].filter(Boolean).length;
  return { rule: "patient_surveys-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11PatientSurveys(record = {}) {
  const score = [record.completedAt, record.channel].filter(Boolean).length;
  return { rule: "patient_surveys-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12PatientSurveys(record = {}) {
  const score = [record.channel, record.status].filter(Boolean).length;
  return { rule: "patient_surveys-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
