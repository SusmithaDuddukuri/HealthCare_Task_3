/** Symptoms domain service for VitaCare healthcare operations. */
export const SymptomsFields = ["symptomId", "patientId", "name", "severity", "durationDays", "onsetDate", "status"];
export const SymptomsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createSymptoms(input = {}) {
  const now = new Date().toISOString();
  return {
    symptomId: input.symptomId ?? null,
    patientId: input.patientId ?? null,
    name: input.name ?? null,
    severity: input.severity ?? null,
    durationDays: input.durationDays ?? null,
    onsetDate: input.onsetDate ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeSymptoms(record = {}) {
  const normalized = createSymptoms(record);
  if (typeof normalized.symptomId === "string") normalized.symptomId = normalized.symptomId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.name === "string") normalized.name = normalized.name.trim();
  if (typeof normalized.severity === "string") normalized.severity = normalized.severity.trim();
  if (typeof normalized.durationDays === "string") normalized.durationDays = normalized.durationDays.trim();
  if (typeof normalized.onsetDate === "string") normalized.onsetDate = normalized.onsetDate.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateSymptoms(record = {}) {
  const errors = {};
  if (record.symptomId === null || record.symptomId === undefined || record.symptomId === "") errors.symptomId = "symptomId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.name === null || record.name === undefined || record.name === "") errors.name = "name is required";
  if (record.severity === null || record.severity === undefined || record.severity === "") errors.severity = "severity is required";
  if (record.durationDays === null || record.durationDays === undefined || record.durationDays === "") errors.durationDays = "durationDays is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleSymptomsRecords = [
  {
    symptomId: "SYMPTOMID-0001",
    patientId: "PATIENTID-0001",
    name: `name $1`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0002",
    patientId: "PATIENTID-0002",
    name: `name $2`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0003",
    patientId: "PATIENTID-0003",
    name: `name $3`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0004",
    patientId: "PATIENTID-0004",
    name: `name $4`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0005",
    patientId: "PATIENTID-0005",
    name: `name $5`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0006",
    patientId: "PATIENTID-0006",
    name: `name $6`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0007",
    patientId: "PATIENTID-0007",
    name: `name $7`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0008",
    patientId: "PATIENTID-0008",
    name: `name $8`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0009",
    patientId: "PATIENTID-0009",
    name: `name $9`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0010",
    patientId: "PATIENTID-0010",
    name: `name $10`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0011",
    patientId: "PATIENTID-0011",
    name: `name $11`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0012",
    patientId: "PATIENTID-0012",
    name: `name $12`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0013",
    patientId: "PATIENTID-0013",
    name: `name $13`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0014",
    patientId: "PATIENTID-0014",
    name: `name $14`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0015",
    patientId: "PATIENTID-0015",
    name: `name $15`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0016",
    patientId: "PATIENTID-0016",
    name: `name $16`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0017",
    patientId: "PATIENTID-0017",
    name: `name $17`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0018",
    patientId: "PATIENTID-0018",
    name: `name $18`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0019",
    patientId: "PATIENTID-0019",
    name: `name $19`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0020",
    patientId: "PATIENTID-0020",
    name: `name $20`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0021",
    patientId: "PATIENTID-0021",
    name: `name $21`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0022",
    patientId: "PATIENTID-0022",
    name: `name $22`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0023",
    patientId: "PATIENTID-0023",
    name: `name $23`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0024",
    patientId: "PATIENTID-0024",
    name: `name $24`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0025",
    patientId: "PATIENTID-0025",
    name: `name $25`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0026",
    patientId: "PATIENTID-0026",
    name: `name $26`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0027",
    patientId: "PATIENTID-0027",
    name: `name $27`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0028",
    patientId: "PATIENTID-0028",
    name: `name $28`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0029",
    patientId: "PATIENTID-0029",
    name: `name $29`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0030",
    patientId: "PATIENTID-0030",
    name: `name $30`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0031",
    patientId: "PATIENTID-0031",
    name: `name $31`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0032",
    patientId: "PATIENTID-0032",
    name: `name $32`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0033",
    patientId: "PATIENTID-0033",
    name: `name $33`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0034",
    patientId: "PATIENTID-0034",
    name: `name $34`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0035",
    patientId: "PATIENTID-0035",
    name: `name $35`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0036",
    patientId: "PATIENTID-0036",
    name: `name $36`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0037",
    patientId: "PATIENTID-0037",
    name: `name $37`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0038",
    patientId: "PATIENTID-0038",
    name: `name $38`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0039",
    patientId: "PATIENTID-0039",
    name: `name $39`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0040",
    patientId: "PATIENTID-0040",
    name: `name $40`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0041",
    patientId: "PATIENTID-0041",
    name: `name $41`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0042",
    patientId: "PATIENTID-0042",
    name: `name $42`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0043",
    patientId: "PATIENTID-0043",
    name: `name $43`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0044",
    patientId: "PATIENTID-0044",
    name: `name $44`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0045",
    patientId: "PATIENTID-0045",
    name: `name $45`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0046",
    patientId: "PATIENTID-0046",
    name: `name $46`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0047",
    patientId: "PATIENTID-0047",
    name: `name $47`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0048",
    patientId: "PATIENTID-0048",
    name: `name $48`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0049",
    patientId: "PATIENTID-0049",
    name: `name $49`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0050",
    patientId: "PATIENTID-0050",
    name: `name $50`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0051",
    patientId: "PATIENTID-0051",
    name: `name $51`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0052",
    patientId: "PATIENTID-0052",
    name: `name $52`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0053",
    patientId: "PATIENTID-0053",
    name: `name $53`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0054",
    patientId: "PATIENTID-0054",
    name: `name $54`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0055",
    patientId: "PATIENTID-0055",
    name: `name $55`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0056",
    patientId: "PATIENTID-0056",
    name: `name $56`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0057",
    patientId: "PATIENTID-0057",
    name: `name $57`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0058",
    patientId: "PATIENTID-0058",
    name: `name $58`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0059",
    patientId: "PATIENTID-0059",
    name: `name $59`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    symptomId: "SYMPTOMID-0060",
    patientId: "PATIENTID-0060",
    name: `name $60`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    durationDays: (i % 20) + 1,
    onsetDate: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findSymptomsById(records, id) {
  return records.find(record => record.symptomId === id) ?? null;
}
export function filterSymptoms(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchSymptoms(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortSymptoms(records, field = "symptomId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateSymptoms(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeSymptoms(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateSymptoms(records, id, patch = {}) {
  return records.map(record => record.symptomId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeSymptoms(records, id) {
  return records.filter(record => record.symptomId !== id);
}
export function upsertSymptoms(records, record) {
  const existing = findSymptomsById(records, record.symptomId);
  return existing ? updateSymptoms(records, record.symptomId, record) : [...records, normalizeSymptoms(record)];
}
export function groupSymptomsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countSymptomsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupSymptomsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapSymptomsToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.symptomId, label: String(record[labelField] ?? record.symptomId) }));
}
export function mergeSymptomsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.symptomId === record.symptomId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditSymptomsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateSymptomsCompleteness(record = {}) {
  const required = ["symptomId", "patientId", "name", "severity", "durationDays"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Symptoms(record = {}) {
  const score = [record.patientId, record.name].filter(Boolean).length;
  return { rule: "symptoms-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Symptoms(record = {}) {
  const score = [record.name, record.severity].filter(Boolean).length;
  return { rule: "symptoms-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Symptoms(record = {}) {
  const score = [record.severity, record.durationDays].filter(Boolean).length;
  return { rule: "symptoms-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Symptoms(record = {}) {
  const score = [record.durationDays, record.onsetDate].filter(Boolean).length;
  return { rule: "symptoms-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Symptoms(record = {}) {
  const score = [record.onsetDate, record.status].filter(Boolean).length;
  return { rule: "symptoms-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Symptoms(record = {}) {
  const score = [record.status, record.symptomId].filter(Boolean).length;
  return { rule: "symptoms-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Symptoms(record = {}) {
  const score = [record.symptomId, record.patientId].filter(Boolean).length;
  return { rule: "symptoms-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Symptoms(record = {}) {
  const score = [record.patientId, record.name].filter(Boolean).length;
  return { rule: "symptoms-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Symptoms(record = {}) {
  const score = [record.name, record.severity].filter(Boolean).length;
  return { rule: "symptoms-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Symptoms(record = {}) {
  const score = [record.severity, record.durationDays].filter(Boolean).length;
  return { rule: "symptoms-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Symptoms(record = {}) {
  const score = [record.durationDays, record.onsetDate].filter(Boolean).length;
  return { rule: "symptoms-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Symptoms(record = {}) {
  const score = [record.onsetDate, record.status].filter(Boolean).length;
  return { rule: "symptoms-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
