/** PatientHistory domain service for VitaCare healthcare operations. */
export const PatientHistoryFields = ["recordId", "patientId", "condition", "onsetDate", "severity", "status", "notes"];
export const PatientHistoryStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createPatientHistory(input = {}) {
  const now = new Date().toISOString();
  return {
    recordId: input.recordId ?? null,
    patientId: input.patientId ?? null,
    condition: input.condition ?? null,
    onsetDate: input.onsetDate ?? null,
    severity: input.severity ?? null,
    status: input.status ?? null,
    notes: input.notes ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizePatientHistory(record = {}) {
  const normalized = createPatientHistory(record);
  if (typeof normalized.recordId === "string") normalized.recordId = normalized.recordId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.condition === "string") normalized.condition = normalized.condition.trim();
  if (typeof normalized.onsetDate === "string") normalized.onsetDate = normalized.onsetDate.trim();
  if (typeof normalized.severity === "string") normalized.severity = normalized.severity.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  if (typeof normalized.notes === "string") normalized.notes = normalized.notes.trim();
  return normalized;
}
export function validatePatientHistory(record = {}) {
  const errors = {};
  if (record.recordId === null || record.recordId === undefined || record.recordId === "") errors.recordId = "recordId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.condition === null || record.condition === undefined || record.condition === "") errors.condition = "condition is required";
  if (record.onsetDate === null || record.onsetDate === undefined || record.onsetDate === "") errors.onsetDate = "onsetDate is required";
  if (record.severity === null || record.severity === undefined || record.severity === "") errors.severity = "severity is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const samplePatientHistoryRecords = [
  {
    recordId: "RECORDID-0001",
    patientId: "PATIENTID-0001",
    condition: `condition $1`,
    onsetDate: "2026-09-02",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$1`,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0002",
    patientId: "PATIENTID-0002",
    condition: `condition $2`,
    onsetDate: "2026-09-03",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$2`,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0003",
    patientId: "PATIENTID-0003",
    condition: `condition $3`,
    onsetDate: "2026-09-04",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$3`,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0004",
    patientId: "PATIENTID-0004",
    condition: `condition $4`,
    onsetDate: "2026-09-05",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$4`,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0005",
    patientId: "PATIENTID-0005",
    condition: `condition $5`,
    onsetDate: "2026-09-06",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$5`,
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0006",
    patientId: "PATIENTID-0006",
    condition: `condition $6`,
    onsetDate: "2026-09-07",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$6`,
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0007",
    patientId: "PATIENTID-0007",
    condition: `condition $7`,
    onsetDate: "2026-09-08",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$7`,
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0008",
    patientId: "PATIENTID-0008",
    condition: `condition $8`,
    onsetDate: "2026-09-09",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$8`,
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0009",
    patientId: "PATIENTID-0009",
    condition: `condition $9`,
    onsetDate: "2026-09-10",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$9`,
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0010",
    patientId: "PATIENTID-0010",
    condition: `condition $10`,
    onsetDate: "2026-09-11",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$10`,
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0011",
    patientId: "PATIENTID-0011",
    condition: `condition $11`,
    onsetDate: "2026-09-12",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$11`,
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0012",
    patientId: "PATIENTID-0012",
    condition: `condition $12`,
    onsetDate: "2026-09-13",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$12`,
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0013",
    patientId: "PATIENTID-0013",
    condition: `condition $13`,
    onsetDate: "2026-09-14",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$13`,
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0014",
    patientId: "PATIENTID-0014",
    condition: `condition $14`,
    onsetDate: "2026-09-15",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$14`,
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0015",
    patientId: "PATIENTID-0015",
    condition: `condition $15`,
    onsetDate: "2026-09-16",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$15`,
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0016",
    patientId: "PATIENTID-0016",
    condition: `condition $16`,
    onsetDate: "2026-09-17",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$16`,
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0017",
    patientId: "PATIENTID-0017",
    condition: `condition $17`,
    onsetDate: "2026-09-18",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$17`,
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0018",
    patientId: "PATIENTID-0018",
    condition: `condition $18`,
    onsetDate: "2026-09-19",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$18`,
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0019",
    patientId: "PATIENTID-0019",
    condition: `condition $19`,
    onsetDate: "2026-09-20",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$19`,
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0020",
    patientId: "PATIENTID-0020",
    condition: `condition $20`,
    onsetDate: "2026-09-21",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$20`,
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0021",
    patientId: "PATIENTID-0021",
    condition: `condition $21`,
    onsetDate: "2026-09-22",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$21`,
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0022",
    patientId: "PATIENTID-0022",
    condition: `condition $22`,
    onsetDate: "2026-09-23",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$22`,
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0023",
    patientId: "PATIENTID-0023",
    condition: `condition $23`,
    onsetDate: "2026-09-24",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$23`,
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0024",
    patientId: "PATIENTID-0024",
    condition: `condition $24`,
    onsetDate: "2026-09-25",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$24`,
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0025",
    patientId: "PATIENTID-0025",
    condition: `condition $25`,
    onsetDate: "2026-09-26",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$25`,
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0026",
    patientId: "PATIENTID-0026",
    condition: `condition $26`,
    onsetDate: "2026-09-27",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$26`,
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0027",
    patientId: "PATIENTID-0027",
    condition: `condition $27`,
    onsetDate: "2026-09-28",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$27`,
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0028",
    patientId: "PATIENTID-0028",
    condition: `condition $28`,
    onsetDate: "2026-09-01",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$28`,
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0029",
    patientId: "PATIENTID-0029",
    condition: `condition $29`,
    onsetDate: "2026-09-02",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$29`,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0030",
    patientId: "PATIENTID-0030",
    condition: `condition $30`,
    onsetDate: "2026-09-03",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$30`,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0031",
    patientId: "PATIENTID-0031",
    condition: `condition $31`,
    onsetDate: "2026-09-04",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$31`,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0032",
    patientId: "PATIENTID-0032",
    condition: `condition $32`,
    onsetDate: "2026-09-05",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$32`,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0033",
    patientId: "PATIENTID-0033",
    condition: `condition $33`,
    onsetDate: "2026-09-06",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$33`,
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0034",
    patientId: "PATIENTID-0034",
    condition: `condition $34`,
    onsetDate: "2026-09-07",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$34`,
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0035",
    patientId: "PATIENTID-0035",
    condition: `condition $35`,
    onsetDate: "2026-09-08",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$35`,
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0036",
    patientId: "PATIENTID-0036",
    condition: `condition $36`,
    onsetDate: "2026-09-09",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$36`,
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0037",
    patientId: "PATIENTID-0037",
    condition: `condition $37`,
    onsetDate: "2026-09-10",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$37`,
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0038",
    patientId: "PATIENTID-0038",
    condition: `condition $38`,
    onsetDate: "2026-09-11",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$38`,
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0039",
    patientId: "PATIENTID-0039",
    condition: `condition $39`,
    onsetDate: "2026-09-12",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$39`,
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0040",
    patientId: "PATIENTID-0040",
    condition: `condition $40`,
    onsetDate: "2026-09-13",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$40`,
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0041",
    patientId: "PATIENTID-0041",
    condition: `condition $41`,
    onsetDate: "2026-09-14",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$41`,
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0042",
    patientId: "PATIENTID-0042",
    condition: `condition $42`,
    onsetDate: "2026-09-15",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$42`,
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0043",
    patientId: "PATIENTID-0043",
    condition: `condition $43`,
    onsetDate: "2026-09-16",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$43`,
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0044",
    patientId: "PATIENTID-0044",
    condition: `condition $44`,
    onsetDate: "2026-09-17",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$44`,
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0045",
    patientId: "PATIENTID-0045",
    condition: `condition $45`,
    onsetDate: "2026-09-18",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$45`,
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0046",
    patientId: "PATIENTID-0046",
    condition: `condition $46`,
    onsetDate: "2026-09-19",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$46`,
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0047",
    patientId: "PATIENTID-0047",
    condition: `condition $47`,
    onsetDate: "2026-09-20",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$47`,
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0048",
    patientId: "PATIENTID-0048",
    condition: `condition $48`,
    onsetDate: "2026-09-21",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$48`,
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0049",
    patientId: "PATIENTID-0049",
    condition: `condition $49`,
    onsetDate: "2026-09-22",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$49`,
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0050",
    patientId: "PATIENTID-0050",
    condition: `condition $50`,
    onsetDate: "2026-09-23",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$50`,
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0051",
    patientId: "PATIENTID-0051",
    condition: `condition $51`,
    onsetDate: "2026-09-24",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$51`,
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0052",
    patientId: "PATIENTID-0052",
    condition: `condition $52`,
    onsetDate: "2026-09-25",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$52`,
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0053",
    patientId: "PATIENTID-0053",
    condition: `condition $53`,
    onsetDate: "2026-09-26",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$53`,
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0054",
    patientId: "PATIENTID-0054",
    condition: `condition $54`,
    onsetDate: "2026-09-27",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$54`,
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0055",
    patientId: "PATIENTID-0055",
    condition: `condition $55`,
    onsetDate: "2026-09-28",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$55`,
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0056",
    patientId: "PATIENTID-0056",
    condition: `condition $56`,
    onsetDate: "2026-09-01",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$56`,
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0057",
    patientId: "PATIENTID-0057",
    condition: `condition $57`,
    onsetDate: "2026-09-02",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$57`,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0058",
    patientId: "PATIENTID-0058",
    condition: `condition $58`,
    onsetDate: "2026-09-03",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$58`,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0059",
    patientId: "PATIENTID-0059",
    condition: `condition $59`,
    onsetDate: "2026-09-04",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$59`,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    recordId: "RECORDID-0060",
    patientId: "PATIENTID-0060",
    condition: `condition $60`,
    onsetDate: "2026-09-05",
    severity: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    notes: `notes-$60`,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findPatientHistoryById(records, id) {
  return records.find(record => record.recordId === id) ?? null;
}
export function filterPatientHistory(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchPatientHistory(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortPatientHistory(records, field = "recordId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginatePatientHistory(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizePatientHistory(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updatePatientHistory(records, id, patch = {}) {
  return records.map(record => record.recordId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removePatientHistory(records, id) {
  return records.filter(record => record.recordId !== id);
}
export function upsertPatientHistory(records, record) {
  const existing = findPatientHistoryById(records, record.recordId);
  return existing ? updatePatientHistory(records, record.recordId, record) : [...records, normalizePatientHistory(record)];
}
export function groupPatientHistoryBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countPatientHistoryBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupPatientHistoryBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapPatientHistoryToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.recordId, label: String(record[labelField] ?? record.recordId) }));
}
export function mergePatientHistoryLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.recordId === record.recordId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditPatientHistoryChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculatePatientHistoryCompleteness(record = {}) {
  const required = ["recordId", "patientId", "condition", "onsetDate", "severity"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1PatientHistory(record = {}) {
  const score = [record.patientId, record.condition].filter(Boolean).length;
  return { rule: "patient_history-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2PatientHistory(record = {}) {
  const score = [record.condition, record.onsetDate].filter(Boolean).length;
  return { rule: "patient_history-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3PatientHistory(record = {}) {
  const score = [record.onsetDate, record.severity].filter(Boolean).length;
  return { rule: "patient_history-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4PatientHistory(record = {}) {
  const score = [record.severity, record.status].filter(Boolean).length;
  return { rule: "patient_history-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5PatientHistory(record = {}) {
  const score = [record.status, record.notes].filter(Boolean).length;
  return { rule: "patient_history-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6PatientHistory(record = {}) {
  const score = [record.notes, record.recordId].filter(Boolean).length;
  return { rule: "patient_history-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7PatientHistory(record = {}) {
  const score = [record.recordId, record.patientId].filter(Boolean).length;
  return { rule: "patient_history-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8PatientHistory(record = {}) {
  const score = [record.patientId, record.condition].filter(Boolean).length;
  return { rule: "patient_history-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9PatientHistory(record = {}) {
  const score = [record.condition, record.onsetDate].filter(Boolean).length;
  return { rule: "patient_history-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10PatientHistory(record = {}) {
  const score = [record.onsetDate, record.severity].filter(Boolean).length;
  return { rule: "patient_history-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11PatientHistory(record = {}) {
  const score = [record.severity, record.status].filter(Boolean).length;
  return { rule: "patient_history-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12PatientHistory(record = {}) {
  const score = [record.status, record.notes].filter(Boolean).length;
  return { rule: "patient_history-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
