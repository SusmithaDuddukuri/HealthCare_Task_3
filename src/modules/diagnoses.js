/** Diagnoses domain service for VitaCare healthcare operations. */
export const DiagnosesFields = ["diagnosisId", "patientId", "code", "description", "severity", "onsetDate", "status"];
export const DiagnosesStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createDiagnoses(input = {}) {
  const now = new Date().toISOString();
  return {
    diagnosisId: input.diagnosisId ?? null,
    patientId: input.patientId ?? null,
    code: input.code ?? null,
    description: input.description ?? null,
    severity: input.severity ?? null,
    onsetDate: input.onsetDate ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeDiagnoses(record = {}) {
  const normalized = createDiagnoses(record);
  if (typeof normalized.diagnosisId === "string") normalized.diagnosisId = normalized.diagnosisId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.code === "string") normalized.code = normalized.code.trim();
  if (typeof normalized.description === "string") normalized.description = normalized.description.trim();
  if (typeof normalized.severity === "string") normalized.severity = normalized.severity.trim();
  if (typeof normalized.onsetDate === "string") normalized.onsetDate = normalized.onsetDate.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateDiagnoses(record = {}) {
  const errors = {};
  if (record.diagnosisId === null || record.diagnosisId === undefined || record.diagnosisId === "") errors.diagnosisId = "diagnosisId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.code === null || record.code === undefined || record.code === "") errors.code = "code is required";
  if (record.description === null || record.description === undefined || record.description === "") errors.description = "description is required";
  if (record.severity === null || record.severity === undefined || record.severity === "") errors.severity = "severity is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleDiagnosesRecords = [
  {
    diagnosisId: "DIAGNOSISID-0001",
    patientId: "PATIENTID-0001",
    code: `code-$1`,
    description: `description $1`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0002",
    patientId: "PATIENTID-0002",
    code: `code-$2`,
    description: `description $2`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0003",
    patientId: "PATIENTID-0003",
    code: `code-$3`,
    description: `description $3`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0004",
    patientId: "PATIENTID-0004",
    code: `code-$4`,
    description: `description $4`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0005",
    patientId: "PATIENTID-0005",
    code: `code-$5`,
    description: `description $5`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0006",
    patientId: "PATIENTID-0006",
    code: `code-$6`,
    description: `description $6`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0007",
    patientId: "PATIENTID-0007",
    code: `code-$7`,
    description: `description $7`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0008",
    patientId: "PATIENTID-0008",
    code: `code-$8`,
    description: `description $8`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0009",
    patientId: "PATIENTID-0009",
    code: `code-$9`,
    description: `description $9`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0010",
    patientId: "PATIENTID-0010",
    code: `code-$10`,
    description: `description $10`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0011",
    patientId: "PATIENTID-0011",
    code: `code-$11`,
    description: `description $11`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0012",
    patientId: "PATIENTID-0012",
    code: `code-$12`,
    description: `description $12`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0013",
    patientId: "PATIENTID-0013",
    code: `code-$13`,
    description: `description $13`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0014",
    patientId: "PATIENTID-0014",
    code: `code-$14`,
    description: `description $14`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0015",
    patientId: "PATIENTID-0015",
    code: `code-$15`,
    description: `description $15`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0016",
    patientId: "PATIENTID-0016",
    code: `code-$16`,
    description: `description $16`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0017",
    patientId: "PATIENTID-0017",
    code: `code-$17`,
    description: `description $17`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0018",
    patientId: "PATIENTID-0018",
    code: `code-$18`,
    description: `description $18`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0019",
    patientId: "PATIENTID-0019",
    code: `code-$19`,
    description: `description $19`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0020",
    patientId: "PATIENTID-0020",
    code: `code-$20`,
    description: `description $20`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0021",
    patientId: "PATIENTID-0021",
    code: `code-$21`,
    description: `description $21`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0022",
    patientId: "PATIENTID-0022",
    code: `code-$22`,
    description: `description $22`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0023",
    patientId: "PATIENTID-0023",
    code: `code-$23`,
    description: `description $23`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0024",
    patientId: "PATIENTID-0024",
    code: `code-$24`,
    description: `description $24`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0025",
    patientId: "PATIENTID-0025",
    code: `code-$25`,
    description: `description $25`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0026",
    patientId: "PATIENTID-0026",
    code: `code-$26`,
    description: `description $26`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0027",
    patientId: "PATIENTID-0027",
    code: `code-$27`,
    description: `description $27`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0028",
    patientId: "PATIENTID-0028",
    code: `code-$28`,
    description: `description $28`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0029",
    patientId: "PATIENTID-0029",
    code: `code-$29`,
    description: `description $29`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0030",
    patientId: "PATIENTID-0030",
    code: `code-$30`,
    description: `description $30`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0031",
    patientId: "PATIENTID-0031",
    code: `code-$31`,
    description: `description $31`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0032",
    patientId: "PATIENTID-0032",
    code: `code-$32`,
    description: `description $32`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0033",
    patientId: "PATIENTID-0033",
    code: `code-$33`,
    description: `description $33`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0034",
    patientId: "PATIENTID-0034",
    code: `code-$34`,
    description: `description $34`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0035",
    patientId: "PATIENTID-0035",
    code: `code-$35`,
    description: `description $35`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0036",
    patientId: "PATIENTID-0036",
    code: `code-$36`,
    description: `description $36`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0037",
    patientId: "PATIENTID-0037",
    code: `code-$37`,
    description: `description $37`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0038",
    patientId: "PATIENTID-0038",
    code: `code-$38`,
    description: `description $38`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0039",
    patientId: "PATIENTID-0039",
    code: `code-$39`,
    description: `description $39`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0040",
    patientId: "PATIENTID-0040",
    code: `code-$40`,
    description: `description $40`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0041",
    patientId: "PATIENTID-0041",
    code: `code-$41`,
    description: `description $41`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0042",
    patientId: "PATIENTID-0042",
    code: `code-$42`,
    description: `description $42`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0043",
    patientId: "PATIENTID-0043",
    code: `code-$43`,
    description: `description $43`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0044",
    patientId: "PATIENTID-0044",
    code: `code-$44`,
    description: `description $44`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0045",
    patientId: "PATIENTID-0045",
    code: `code-$45`,
    description: `description $45`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0046",
    patientId: "PATIENTID-0046",
    code: `code-$46`,
    description: `description $46`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0047",
    patientId: "PATIENTID-0047",
    code: `code-$47`,
    description: `description $47`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0048",
    patientId: "PATIENTID-0048",
    code: `code-$48`,
    description: `description $48`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0049",
    patientId: "PATIENTID-0049",
    code: `code-$49`,
    description: `description $49`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0050",
    patientId: "PATIENTID-0050",
    code: `code-$50`,
    description: `description $50`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0051",
    patientId: "PATIENTID-0051",
    code: `code-$51`,
    description: `description $51`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0052",
    patientId: "PATIENTID-0052",
    code: `code-$52`,
    description: `description $52`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0053",
    patientId: "PATIENTID-0053",
    code: `code-$53`,
    description: `description $53`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0054",
    patientId: "PATIENTID-0054",
    code: `code-$54`,
    description: `description $54`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0055",
    patientId: "PATIENTID-0055",
    code: `code-$55`,
    description: `description $55`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0056",
    patientId: "PATIENTID-0056",
    code: `code-$56`,
    description: `description $56`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0057",
    patientId: "PATIENTID-0057",
    code: `code-$57`,
    description: `description $57`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0058",
    patientId: "PATIENTID-0058",
    code: `code-$58`,
    description: `description $58`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0059",
    patientId: "PATIENTID-0059",
    code: `code-$59`,
    description: `description $59`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    diagnosisId: "DIAGNOSISID-0060",
    patientId: "PATIENTID-0060",
    code: `code-$60`,
    description: `description $60`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    onsetDate: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findDiagnosesById(records, id) {
  return records.find(record => record.diagnosisId === id) ?? null;
}
export function filterDiagnoses(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchDiagnoses(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortDiagnoses(records, field = "diagnosisId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateDiagnoses(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeDiagnoses(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateDiagnoses(records, id, patch = {}) {
  return records.map(record => record.diagnosisId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeDiagnoses(records, id) {
  return records.filter(record => record.diagnosisId !== id);
}
export function upsertDiagnoses(records, record) {
  const existing = findDiagnosesById(records, record.diagnosisId);
  return existing ? updateDiagnoses(records, record.diagnosisId, record) : [...records, normalizeDiagnoses(record)];
}
export function groupDiagnosesBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countDiagnosesBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupDiagnosesBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapDiagnosesToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.diagnosisId, label: String(record[labelField] ?? record.diagnosisId) }));
}
export function mergeDiagnosesLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.diagnosisId === record.diagnosisId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditDiagnosesChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateDiagnosesCompleteness(record = {}) {
  const required = ["diagnosisId", "patientId", "code", "description", "severity"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Diagnoses(record = {}) {
  const score = [record.patientId, record.code].filter(Boolean).length;
  return { rule: "diagnoses-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Diagnoses(record = {}) {
  const score = [record.code, record.description].filter(Boolean).length;
  return { rule: "diagnoses-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Diagnoses(record = {}) {
  const score = [record.description, record.severity].filter(Boolean).length;
  return { rule: "diagnoses-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Diagnoses(record = {}) {
  const score = [record.severity, record.onsetDate].filter(Boolean).length;
  return { rule: "diagnoses-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Diagnoses(record = {}) {
  const score = [record.onsetDate, record.status].filter(Boolean).length;
  return { rule: "diagnoses-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Diagnoses(record = {}) {
  const score = [record.status, record.diagnosisId].filter(Boolean).length;
  return { rule: "diagnoses-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Diagnoses(record = {}) {
  const score = [record.diagnosisId, record.patientId].filter(Boolean).length;
  return { rule: "diagnoses-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Diagnoses(record = {}) {
  const score = [record.patientId, record.code].filter(Boolean).length;
  return { rule: "diagnoses-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Diagnoses(record = {}) {
  const score = [record.code, record.description].filter(Boolean).length;
  return { rule: "diagnoses-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Diagnoses(record = {}) {
  const score = [record.description, record.severity].filter(Boolean).length;
  return { rule: "diagnoses-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Diagnoses(record = {}) {
  const score = [record.severity, record.onsetDate].filter(Boolean).length;
  return { rule: "diagnoses-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Diagnoses(record = {}) {
  const score = [record.onsetDate, record.status].filter(Boolean).length;
  return { rule: "diagnoses-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
