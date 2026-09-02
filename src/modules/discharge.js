/** Discharge domain service for VitaCare healthcare operations. */
export const DischargeFields = ["dischargeId", "admissionId", "patientId", "dischargedAt", "summary", "followUpDate", "status"];
export const DischargeStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createDischarge(input = {}) {
  const now = new Date().toISOString();
  return {
    dischargeId: input.dischargeId ?? null,
    admissionId: input.admissionId ?? null,
    patientId: input.patientId ?? null,
    dischargedAt: input.dischargedAt ?? null,
    summary: input.summary ?? null,
    followUpDate: input.followUpDate ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeDischarge(record = {}) {
  const normalized = createDischarge(record);
  if (typeof normalized.dischargeId === "string") normalized.dischargeId = normalized.dischargeId.trim();
  if (typeof normalized.admissionId === "string") normalized.admissionId = normalized.admissionId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.dischargedAt === "string") normalized.dischargedAt = normalized.dischargedAt.trim();
  if (typeof normalized.summary === "string") normalized.summary = normalized.summary.trim();
  if (typeof normalized.followUpDate === "string") normalized.followUpDate = normalized.followUpDate.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateDischarge(record = {}) {
  const errors = {};
  if (record.dischargeId === null || record.dischargeId === undefined || record.dischargeId === "") errors.dischargeId = "dischargeId is required";
  if (record.admissionId === null || record.admissionId === undefined || record.admissionId === "") errors.admissionId = "admissionId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.dischargedAt === null || record.dischargedAt === undefined || record.dischargedAt === "") errors.dischargedAt = "dischargedAt is required";
  if (record.summary === null || record.summary === undefined || record.summary === "") errors.summary = "summary is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleDischargeRecords = [
  {
    dischargeId: "DISCHARGEID-0001",
    admissionId: "ADMISSIONID-0001",
    patientId: "PATIENTID-0001",
    dischargedAt: "2026-09-02",
    summary: `summary-$1`,
    followUpDate: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0002",
    admissionId: "ADMISSIONID-0002",
    patientId: "PATIENTID-0002",
    dischargedAt: "2026-09-03",
    summary: `summary-$2`,
    followUpDate: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0003",
    admissionId: "ADMISSIONID-0003",
    patientId: "PATIENTID-0003",
    dischargedAt: "2026-09-04",
    summary: `summary-$3`,
    followUpDate: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0004",
    admissionId: "ADMISSIONID-0004",
    patientId: "PATIENTID-0004",
    dischargedAt: "2026-09-05",
    summary: `summary-$4`,
    followUpDate: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0005",
    admissionId: "ADMISSIONID-0005",
    patientId: "PATIENTID-0005",
    dischargedAt: "2026-09-06",
    summary: `summary-$5`,
    followUpDate: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0006",
    admissionId: "ADMISSIONID-0006",
    patientId: "PATIENTID-0006",
    dischargedAt: "2026-09-07",
    summary: `summary-$6`,
    followUpDate: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0007",
    admissionId: "ADMISSIONID-0007",
    patientId: "PATIENTID-0007",
    dischargedAt: "2026-09-08",
    summary: `summary-$7`,
    followUpDate: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0008",
    admissionId: "ADMISSIONID-0008",
    patientId: "PATIENTID-0008",
    dischargedAt: "2026-09-09",
    summary: `summary-$8`,
    followUpDate: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0009",
    admissionId: "ADMISSIONID-0009",
    patientId: "PATIENTID-0009",
    dischargedAt: "2026-09-10",
    summary: `summary-$9`,
    followUpDate: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0010",
    admissionId: "ADMISSIONID-0010",
    patientId: "PATIENTID-0010",
    dischargedAt: "2026-09-11",
    summary: `summary-$10`,
    followUpDate: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0011",
    admissionId: "ADMISSIONID-0011",
    patientId: "PATIENTID-0011",
    dischargedAt: "2026-09-12",
    summary: `summary-$11`,
    followUpDate: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0012",
    admissionId: "ADMISSIONID-0012",
    patientId: "PATIENTID-0012",
    dischargedAt: "2026-09-13",
    summary: `summary-$12`,
    followUpDate: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0013",
    admissionId: "ADMISSIONID-0013",
    patientId: "PATIENTID-0013",
    dischargedAt: "2026-09-14",
    summary: `summary-$13`,
    followUpDate: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0014",
    admissionId: "ADMISSIONID-0014",
    patientId: "PATIENTID-0014",
    dischargedAt: "2026-09-15",
    summary: `summary-$14`,
    followUpDate: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0015",
    admissionId: "ADMISSIONID-0015",
    patientId: "PATIENTID-0015",
    dischargedAt: "2026-09-16",
    summary: `summary-$15`,
    followUpDate: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0016",
    admissionId: "ADMISSIONID-0016",
    patientId: "PATIENTID-0016",
    dischargedAt: "2026-09-17",
    summary: `summary-$16`,
    followUpDate: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0017",
    admissionId: "ADMISSIONID-0017",
    patientId: "PATIENTID-0017",
    dischargedAt: "2026-09-18",
    summary: `summary-$17`,
    followUpDate: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0018",
    admissionId: "ADMISSIONID-0018",
    patientId: "PATIENTID-0018",
    dischargedAt: "2026-09-19",
    summary: `summary-$18`,
    followUpDate: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0019",
    admissionId: "ADMISSIONID-0019",
    patientId: "PATIENTID-0019",
    dischargedAt: "2026-09-20",
    summary: `summary-$19`,
    followUpDate: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0020",
    admissionId: "ADMISSIONID-0020",
    patientId: "PATIENTID-0020",
    dischargedAt: "2026-09-21",
    summary: `summary-$20`,
    followUpDate: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0021",
    admissionId: "ADMISSIONID-0021",
    patientId: "PATIENTID-0021",
    dischargedAt: "2026-09-22",
    summary: `summary-$21`,
    followUpDate: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0022",
    admissionId: "ADMISSIONID-0022",
    patientId: "PATIENTID-0022",
    dischargedAt: "2026-09-23",
    summary: `summary-$22`,
    followUpDate: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0023",
    admissionId: "ADMISSIONID-0023",
    patientId: "PATIENTID-0023",
    dischargedAt: "2026-09-24",
    summary: `summary-$23`,
    followUpDate: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0024",
    admissionId: "ADMISSIONID-0024",
    patientId: "PATIENTID-0024",
    dischargedAt: "2026-09-25",
    summary: `summary-$24`,
    followUpDate: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0025",
    admissionId: "ADMISSIONID-0025",
    patientId: "PATIENTID-0025",
    dischargedAt: "2026-09-26",
    summary: `summary-$25`,
    followUpDate: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0026",
    admissionId: "ADMISSIONID-0026",
    patientId: "PATIENTID-0026",
    dischargedAt: "2026-09-27",
    summary: `summary-$26`,
    followUpDate: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0027",
    admissionId: "ADMISSIONID-0027",
    patientId: "PATIENTID-0027",
    dischargedAt: "2026-09-28",
    summary: `summary-$27`,
    followUpDate: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0028",
    admissionId: "ADMISSIONID-0028",
    patientId: "PATIENTID-0028",
    dischargedAt: "2026-09-01",
    summary: `summary-$28`,
    followUpDate: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0029",
    admissionId: "ADMISSIONID-0029",
    patientId: "PATIENTID-0029",
    dischargedAt: "2026-09-02",
    summary: `summary-$29`,
    followUpDate: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0030",
    admissionId: "ADMISSIONID-0030",
    patientId: "PATIENTID-0030",
    dischargedAt: "2026-09-03",
    summary: `summary-$30`,
    followUpDate: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0031",
    admissionId: "ADMISSIONID-0031",
    patientId: "PATIENTID-0031",
    dischargedAt: "2026-09-04",
    summary: `summary-$31`,
    followUpDate: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0032",
    admissionId: "ADMISSIONID-0032",
    patientId: "PATIENTID-0032",
    dischargedAt: "2026-09-05",
    summary: `summary-$32`,
    followUpDate: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0033",
    admissionId: "ADMISSIONID-0033",
    patientId: "PATIENTID-0033",
    dischargedAt: "2026-09-06",
    summary: `summary-$33`,
    followUpDate: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0034",
    admissionId: "ADMISSIONID-0034",
    patientId: "PATIENTID-0034",
    dischargedAt: "2026-09-07",
    summary: `summary-$34`,
    followUpDate: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0035",
    admissionId: "ADMISSIONID-0035",
    patientId: "PATIENTID-0035",
    dischargedAt: "2026-09-08",
    summary: `summary-$35`,
    followUpDate: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0036",
    admissionId: "ADMISSIONID-0036",
    patientId: "PATIENTID-0036",
    dischargedAt: "2026-09-09",
    summary: `summary-$36`,
    followUpDate: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0037",
    admissionId: "ADMISSIONID-0037",
    patientId: "PATIENTID-0037",
    dischargedAt: "2026-09-10",
    summary: `summary-$37`,
    followUpDate: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0038",
    admissionId: "ADMISSIONID-0038",
    patientId: "PATIENTID-0038",
    dischargedAt: "2026-09-11",
    summary: `summary-$38`,
    followUpDate: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0039",
    admissionId: "ADMISSIONID-0039",
    patientId: "PATIENTID-0039",
    dischargedAt: "2026-09-12",
    summary: `summary-$39`,
    followUpDate: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0040",
    admissionId: "ADMISSIONID-0040",
    patientId: "PATIENTID-0040",
    dischargedAt: "2026-09-13",
    summary: `summary-$40`,
    followUpDate: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0041",
    admissionId: "ADMISSIONID-0041",
    patientId: "PATIENTID-0041",
    dischargedAt: "2026-09-14",
    summary: `summary-$41`,
    followUpDate: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0042",
    admissionId: "ADMISSIONID-0042",
    patientId: "PATIENTID-0042",
    dischargedAt: "2026-09-15",
    summary: `summary-$42`,
    followUpDate: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0043",
    admissionId: "ADMISSIONID-0043",
    patientId: "PATIENTID-0043",
    dischargedAt: "2026-09-16",
    summary: `summary-$43`,
    followUpDate: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0044",
    admissionId: "ADMISSIONID-0044",
    patientId: "PATIENTID-0044",
    dischargedAt: "2026-09-17",
    summary: `summary-$44`,
    followUpDate: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0045",
    admissionId: "ADMISSIONID-0045",
    patientId: "PATIENTID-0045",
    dischargedAt: "2026-09-18",
    summary: `summary-$45`,
    followUpDate: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0046",
    admissionId: "ADMISSIONID-0046",
    patientId: "PATIENTID-0046",
    dischargedAt: "2026-09-19",
    summary: `summary-$46`,
    followUpDate: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0047",
    admissionId: "ADMISSIONID-0047",
    patientId: "PATIENTID-0047",
    dischargedAt: "2026-09-20",
    summary: `summary-$47`,
    followUpDate: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0048",
    admissionId: "ADMISSIONID-0048",
    patientId: "PATIENTID-0048",
    dischargedAt: "2026-09-21",
    summary: `summary-$48`,
    followUpDate: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0049",
    admissionId: "ADMISSIONID-0049",
    patientId: "PATIENTID-0049",
    dischargedAt: "2026-09-22",
    summary: `summary-$49`,
    followUpDate: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0050",
    admissionId: "ADMISSIONID-0050",
    patientId: "PATIENTID-0050",
    dischargedAt: "2026-09-23",
    summary: `summary-$50`,
    followUpDate: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0051",
    admissionId: "ADMISSIONID-0051",
    patientId: "PATIENTID-0051",
    dischargedAt: "2026-09-24",
    summary: `summary-$51`,
    followUpDate: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0052",
    admissionId: "ADMISSIONID-0052",
    patientId: "PATIENTID-0052",
    dischargedAt: "2026-09-25",
    summary: `summary-$52`,
    followUpDate: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0053",
    admissionId: "ADMISSIONID-0053",
    patientId: "PATIENTID-0053",
    dischargedAt: "2026-09-26",
    summary: `summary-$53`,
    followUpDate: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0054",
    admissionId: "ADMISSIONID-0054",
    patientId: "PATIENTID-0054",
    dischargedAt: "2026-09-27",
    summary: `summary-$54`,
    followUpDate: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0055",
    admissionId: "ADMISSIONID-0055",
    patientId: "PATIENTID-0055",
    dischargedAt: "2026-09-28",
    summary: `summary-$55`,
    followUpDate: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0056",
    admissionId: "ADMISSIONID-0056",
    patientId: "PATIENTID-0056",
    dischargedAt: "2026-09-01",
    summary: `summary-$56`,
    followUpDate: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0057",
    admissionId: "ADMISSIONID-0057",
    patientId: "PATIENTID-0057",
    dischargedAt: "2026-09-02",
    summary: `summary-$57`,
    followUpDate: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0058",
    admissionId: "ADMISSIONID-0058",
    patientId: "PATIENTID-0058",
    dischargedAt: "2026-09-03",
    summary: `summary-$58`,
    followUpDate: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0059",
    admissionId: "ADMISSIONID-0059",
    patientId: "PATIENTID-0059",
    dischargedAt: "2026-09-04",
    summary: `summary-$59`,
    followUpDate: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    dischargeId: "DISCHARGEID-0060",
    admissionId: "ADMISSIONID-0060",
    patientId: "PATIENTID-0060",
    dischargedAt: "2026-09-05",
    summary: `summary-$60`,
    followUpDate: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findDischargeById(records, id) {
  return records.find(record => record.dischargeId === id) ?? null;
}
export function filterDischarge(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchDischarge(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortDischarge(records, field = "dischargeId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateDischarge(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeDischarge(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateDischarge(records, id, patch = {}) {
  return records.map(record => record.dischargeId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeDischarge(records, id) {
  return records.filter(record => record.dischargeId !== id);
}
export function upsertDischarge(records, record) {
  const existing = findDischargeById(records, record.dischargeId);
  return existing ? updateDischarge(records, record.dischargeId, record) : [...records, normalizeDischarge(record)];
}
export function groupDischargeBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countDischargeBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupDischargeBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapDischargeToOptions(records, labelField = "admissionId") {
  return records.map(record => ({ value: record.dischargeId, label: String(record[labelField] ?? record.dischargeId) }));
}
export function mergeDischargeLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.dischargeId === record.dischargeId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditDischargeChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateDischargeCompleteness(record = {}) {
  const required = ["dischargeId", "admissionId", "patientId", "dischargedAt", "summary"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Discharge(record = {}) {
  const score = [record.admissionId, record.patientId].filter(Boolean).length;
  return { rule: "discharge-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Discharge(record = {}) {
  const score = [record.patientId, record.dischargedAt].filter(Boolean).length;
  return { rule: "discharge-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Discharge(record = {}) {
  const score = [record.dischargedAt, record.summary].filter(Boolean).length;
  return { rule: "discharge-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Discharge(record = {}) {
  const score = [record.summary, record.followUpDate].filter(Boolean).length;
  return { rule: "discharge-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Discharge(record = {}) {
  const score = [record.followUpDate, record.status].filter(Boolean).length;
  return { rule: "discharge-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Discharge(record = {}) {
  const score = [record.status, record.dischargeId].filter(Boolean).length;
  return { rule: "discharge-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Discharge(record = {}) {
  const score = [record.dischargeId, record.admissionId].filter(Boolean).length;
  return { rule: "discharge-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Discharge(record = {}) {
  const score = [record.admissionId, record.patientId].filter(Boolean).length;
  return { rule: "discharge-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Discharge(record = {}) {
  const score = [record.patientId, record.dischargedAt].filter(Boolean).length;
  return { rule: "discharge-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Discharge(record = {}) {
  const score = [record.dischargedAt, record.summary].filter(Boolean).length;
  return { rule: "discharge-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Discharge(record = {}) {
  const score = [record.summary, record.followUpDate].filter(Boolean).length;
  return { rule: "discharge-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Discharge(record = {}) {
  const score = [record.followUpDate, record.status].filter(Boolean).length;
  return { rule: "discharge-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
