/** RadiologyReports domain service for VitaCare healthcare operations. */
export const RadiologyReportsFields = ["reportId", "orderId", "patientId", "study", "impression", "reportedBy", "reportedAt"];
export const RadiologyReportsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createRadiologyReports(input = {}) {
  const now = new Date().toISOString();
  return {
    reportId: input.reportId ?? null,
    orderId: input.orderId ?? null,
    patientId: input.patientId ?? null,
    study: input.study ?? null,
    impression: input.impression ?? null,
    reportedBy: input.reportedBy ?? null,
    reportedAt: input.reportedAt ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeRadiologyReports(record = {}) {
  const normalized = createRadiologyReports(record);
  if (typeof normalized.reportId === "string") normalized.reportId = normalized.reportId.trim();
  if (typeof normalized.orderId === "string") normalized.orderId = normalized.orderId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.study === "string") normalized.study = normalized.study.trim();
  if (typeof normalized.impression === "string") normalized.impression = normalized.impression.trim();
  if (typeof normalized.reportedBy === "string") normalized.reportedBy = normalized.reportedBy.trim();
  if (typeof normalized.reportedAt === "string") normalized.reportedAt = normalized.reportedAt.trim();
  return normalized;
}
export function validateRadiologyReports(record = {}) {
  const errors = {};
  if (record.reportId === null || record.reportId === undefined || record.reportId === "") errors.reportId = "reportId is required";
  if (record.orderId === null || record.orderId === undefined || record.orderId === "") errors.orderId = "orderId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.study === null || record.study === undefined || record.study === "") errors.study = "study is required";
  if (record.impression === null || record.impression === undefined || record.impression === "") errors.impression = "impression is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleRadiologyReportsRecords = [
  {
    reportId: "REPORTID-0001",
    orderId: "ORDERID-0001",
    patientId: "PATIENTID-0001",
    study: `study $1`,
    impression: `impression $1`,
    reportedBy: `reportedBy-$1`,
    reportedAt: "2026-09-02",
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0002",
    orderId: "ORDERID-0002",
    patientId: "PATIENTID-0002",
    study: `study $2`,
    impression: `impression $2`,
    reportedBy: `reportedBy-$2`,
    reportedAt: "2026-09-03",
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0003",
    orderId: "ORDERID-0003",
    patientId: "PATIENTID-0003",
    study: `study $3`,
    impression: `impression $3`,
    reportedBy: `reportedBy-$3`,
    reportedAt: "2026-09-04",
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0004",
    orderId: "ORDERID-0004",
    patientId: "PATIENTID-0004",
    study: `study $4`,
    impression: `impression $4`,
    reportedBy: `reportedBy-$4`,
    reportedAt: "2026-09-05",
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0005",
    orderId: "ORDERID-0005",
    patientId: "PATIENTID-0005",
    study: `study $5`,
    impression: `impression $5`,
    reportedBy: `reportedBy-$5`,
    reportedAt: "2026-09-06",
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0006",
    orderId: "ORDERID-0006",
    patientId: "PATIENTID-0006",
    study: `study $6`,
    impression: `impression $6`,
    reportedBy: `reportedBy-$6`,
    reportedAt: "2026-09-07",
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0007",
    orderId: "ORDERID-0007",
    patientId: "PATIENTID-0007",
    study: `study $7`,
    impression: `impression $7`,
    reportedBy: `reportedBy-$7`,
    reportedAt: "2026-09-08",
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0008",
    orderId: "ORDERID-0008",
    patientId: "PATIENTID-0008",
    study: `study $8`,
    impression: `impression $8`,
    reportedBy: `reportedBy-$8`,
    reportedAt: "2026-09-09",
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0009",
    orderId: "ORDERID-0009",
    patientId: "PATIENTID-0009",
    study: `study $9`,
    impression: `impression $9`,
    reportedBy: `reportedBy-$9`,
    reportedAt: "2026-09-10",
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0010",
    orderId: "ORDERID-0010",
    patientId: "PATIENTID-0010",
    study: `study $10`,
    impression: `impression $10`,
    reportedBy: `reportedBy-$10`,
    reportedAt: "2026-09-11",
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0011",
    orderId: "ORDERID-0011",
    patientId: "PATIENTID-0011",
    study: `study $11`,
    impression: `impression $11`,
    reportedBy: `reportedBy-$11`,
    reportedAt: "2026-09-12",
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0012",
    orderId: "ORDERID-0012",
    patientId: "PATIENTID-0012",
    study: `study $12`,
    impression: `impression $12`,
    reportedBy: `reportedBy-$12`,
    reportedAt: "2026-09-13",
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0013",
    orderId: "ORDERID-0013",
    patientId: "PATIENTID-0013",
    study: `study $13`,
    impression: `impression $13`,
    reportedBy: `reportedBy-$13`,
    reportedAt: "2026-09-14",
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0014",
    orderId: "ORDERID-0014",
    patientId: "PATIENTID-0014",
    study: `study $14`,
    impression: `impression $14`,
    reportedBy: `reportedBy-$14`,
    reportedAt: "2026-09-15",
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0015",
    orderId: "ORDERID-0015",
    patientId: "PATIENTID-0015",
    study: `study $15`,
    impression: `impression $15`,
    reportedBy: `reportedBy-$15`,
    reportedAt: "2026-09-16",
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0016",
    orderId: "ORDERID-0016",
    patientId: "PATIENTID-0016",
    study: `study $16`,
    impression: `impression $16`,
    reportedBy: `reportedBy-$16`,
    reportedAt: "2026-09-17",
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0017",
    orderId: "ORDERID-0017",
    patientId: "PATIENTID-0017",
    study: `study $17`,
    impression: `impression $17`,
    reportedBy: `reportedBy-$17`,
    reportedAt: "2026-09-18",
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0018",
    orderId: "ORDERID-0018",
    patientId: "PATIENTID-0018",
    study: `study $18`,
    impression: `impression $18`,
    reportedBy: `reportedBy-$18`,
    reportedAt: "2026-09-19",
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0019",
    orderId: "ORDERID-0019",
    patientId: "PATIENTID-0019",
    study: `study $19`,
    impression: `impression $19`,
    reportedBy: `reportedBy-$19`,
    reportedAt: "2026-09-20",
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0020",
    orderId: "ORDERID-0020",
    patientId: "PATIENTID-0020",
    study: `study $20`,
    impression: `impression $20`,
    reportedBy: `reportedBy-$20`,
    reportedAt: "2026-09-21",
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0021",
    orderId: "ORDERID-0021",
    patientId: "PATIENTID-0021",
    study: `study $21`,
    impression: `impression $21`,
    reportedBy: `reportedBy-$21`,
    reportedAt: "2026-09-22",
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0022",
    orderId: "ORDERID-0022",
    patientId: "PATIENTID-0022",
    study: `study $22`,
    impression: `impression $22`,
    reportedBy: `reportedBy-$22`,
    reportedAt: "2026-09-23",
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0023",
    orderId: "ORDERID-0023",
    patientId: "PATIENTID-0023",
    study: `study $23`,
    impression: `impression $23`,
    reportedBy: `reportedBy-$23`,
    reportedAt: "2026-09-24",
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0024",
    orderId: "ORDERID-0024",
    patientId: "PATIENTID-0024",
    study: `study $24`,
    impression: `impression $24`,
    reportedBy: `reportedBy-$24`,
    reportedAt: "2026-09-25",
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0025",
    orderId: "ORDERID-0025",
    patientId: "PATIENTID-0025",
    study: `study $25`,
    impression: `impression $25`,
    reportedBy: `reportedBy-$25`,
    reportedAt: "2026-09-26",
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0026",
    orderId: "ORDERID-0026",
    patientId: "PATIENTID-0026",
    study: `study $26`,
    impression: `impression $26`,
    reportedBy: `reportedBy-$26`,
    reportedAt: "2026-09-27",
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0027",
    orderId: "ORDERID-0027",
    patientId: "PATIENTID-0027",
    study: `study $27`,
    impression: `impression $27`,
    reportedBy: `reportedBy-$27`,
    reportedAt: "2026-09-28",
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0028",
    orderId: "ORDERID-0028",
    patientId: "PATIENTID-0028",
    study: `study $28`,
    impression: `impression $28`,
    reportedBy: `reportedBy-$28`,
    reportedAt: "2026-09-01",
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0029",
    orderId: "ORDERID-0029",
    patientId: "PATIENTID-0029",
    study: `study $29`,
    impression: `impression $29`,
    reportedBy: `reportedBy-$29`,
    reportedAt: "2026-09-02",
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0030",
    orderId: "ORDERID-0030",
    patientId: "PATIENTID-0030",
    study: `study $30`,
    impression: `impression $30`,
    reportedBy: `reportedBy-$30`,
    reportedAt: "2026-09-03",
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0031",
    orderId: "ORDERID-0031",
    patientId: "PATIENTID-0031",
    study: `study $31`,
    impression: `impression $31`,
    reportedBy: `reportedBy-$31`,
    reportedAt: "2026-09-04",
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0032",
    orderId: "ORDERID-0032",
    patientId: "PATIENTID-0032",
    study: `study $32`,
    impression: `impression $32`,
    reportedBy: `reportedBy-$32`,
    reportedAt: "2026-09-05",
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0033",
    orderId: "ORDERID-0033",
    patientId: "PATIENTID-0033",
    study: `study $33`,
    impression: `impression $33`,
    reportedBy: `reportedBy-$33`,
    reportedAt: "2026-09-06",
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0034",
    orderId: "ORDERID-0034",
    patientId: "PATIENTID-0034",
    study: `study $34`,
    impression: `impression $34`,
    reportedBy: `reportedBy-$34`,
    reportedAt: "2026-09-07",
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0035",
    orderId: "ORDERID-0035",
    patientId: "PATIENTID-0035",
    study: `study $35`,
    impression: `impression $35`,
    reportedBy: `reportedBy-$35`,
    reportedAt: "2026-09-08",
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0036",
    orderId: "ORDERID-0036",
    patientId: "PATIENTID-0036",
    study: `study $36`,
    impression: `impression $36`,
    reportedBy: `reportedBy-$36`,
    reportedAt: "2026-09-09",
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0037",
    orderId: "ORDERID-0037",
    patientId: "PATIENTID-0037",
    study: `study $37`,
    impression: `impression $37`,
    reportedBy: `reportedBy-$37`,
    reportedAt: "2026-09-10",
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0038",
    orderId: "ORDERID-0038",
    patientId: "PATIENTID-0038",
    study: `study $38`,
    impression: `impression $38`,
    reportedBy: `reportedBy-$38`,
    reportedAt: "2026-09-11",
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0039",
    orderId: "ORDERID-0039",
    patientId: "PATIENTID-0039",
    study: `study $39`,
    impression: `impression $39`,
    reportedBy: `reportedBy-$39`,
    reportedAt: "2026-09-12",
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0040",
    orderId: "ORDERID-0040",
    patientId: "PATIENTID-0040",
    study: `study $40`,
    impression: `impression $40`,
    reportedBy: `reportedBy-$40`,
    reportedAt: "2026-09-13",
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0041",
    orderId: "ORDERID-0041",
    patientId: "PATIENTID-0041",
    study: `study $41`,
    impression: `impression $41`,
    reportedBy: `reportedBy-$41`,
    reportedAt: "2026-09-14",
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0042",
    orderId: "ORDERID-0042",
    patientId: "PATIENTID-0042",
    study: `study $42`,
    impression: `impression $42`,
    reportedBy: `reportedBy-$42`,
    reportedAt: "2026-09-15",
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0043",
    orderId: "ORDERID-0043",
    patientId: "PATIENTID-0043",
    study: `study $43`,
    impression: `impression $43`,
    reportedBy: `reportedBy-$43`,
    reportedAt: "2026-09-16",
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0044",
    orderId: "ORDERID-0044",
    patientId: "PATIENTID-0044",
    study: `study $44`,
    impression: `impression $44`,
    reportedBy: `reportedBy-$44`,
    reportedAt: "2026-09-17",
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0045",
    orderId: "ORDERID-0045",
    patientId: "PATIENTID-0045",
    study: `study $45`,
    impression: `impression $45`,
    reportedBy: `reportedBy-$45`,
    reportedAt: "2026-09-18",
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0046",
    orderId: "ORDERID-0046",
    patientId: "PATIENTID-0046",
    study: `study $46`,
    impression: `impression $46`,
    reportedBy: `reportedBy-$46`,
    reportedAt: "2026-09-19",
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0047",
    orderId: "ORDERID-0047",
    patientId: "PATIENTID-0047",
    study: `study $47`,
    impression: `impression $47`,
    reportedBy: `reportedBy-$47`,
    reportedAt: "2026-09-20",
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0048",
    orderId: "ORDERID-0048",
    patientId: "PATIENTID-0048",
    study: `study $48`,
    impression: `impression $48`,
    reportedBy: `reportedBy-$48`,
    reportedAt: "2026-09-21",
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0049",
    orderId: "ORDERID-0049",
    patientId: "PATIENTID-0049",
    study: `study $49`,
    impression: `impression $49`,
    reportedBy: `reportedBy-$49`,
    reportedAt: "2026-09-22",
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0050",
    orderId: "ORDERID-0050",
    patientId: "PATIENTID-0050",
    study: `study $50`,
    impression: `impression $50`,
    reportedBy: `reportedBy-$50`,
    reportedAt: "2026-09-23",
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0051",
    orderId: "ORDERID-0051",
    patientId: "PATIENTID-0051",
    study: `study $51`,
    impression: `impression $51`,
    reportedBy: `reportedBy-$51`,
    reportedAt: "2026-09-24",
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0052",
    orderId: "ORDERID-0052",
    patientId: "PATIENTID-0052",
    study: `study $52`,
    impression: `impression $52`,
    reportedBy: `reportedBy-$52`,
    reportedAt: "2026-09-25",
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0053",
    orderId: "ORDERID-0053",
    patientId: "PATIENTID-0053",
    study: `study $53`,
    impression: `impression $53`,
    reportedBy: `reportedBy-$53`,
    reportedAt: "2026-09-26",
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0054",
    orderId: "ORDERID-0054",
    patientId: "PATIENTID-0054",
    study: `study $54`,
    impression: `impression $54`,
    reportedBy: `reportedBy-$54`,
    reportedAt: "2026-09-27",
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0055",
    orderId: "ORDERID-0055",
    patientId: "PATIENTID-0055",
    study: `study $55`,
    impression: `impression $55`,
    reportedBy: `reportedBy-$55`,
    reportedAt: "2026-09-28",
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0056",
    orderId: "ORDERID-0056",
    patientId: "PATIENTID-0056",
    study: `study $56`,
    impression: `impression $56`,
    reportedBy: `reportedBy-$56`,
    reportedAt: "2026-09-01",
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0057",
    orderId: "ORDERID-0057",
    patientId: "PATIENTID-0057",
    study: `study $57`,
    impression: `impression $57`,
    reportedBy: `reportedBy-$57`,
    reportedAt: "2026-09-02",
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0058",
    orderId: "ORDERID-0058",
    patientId: "PATIENTID-0058",
    study: `study $58`,
    impression: `impression $58`,
    reportedBy: `reportedBy-$58`,
    reportedAt: "2026-09-03",
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0059",
    orderId: "ORDERID-0059",
    patientId: "PATIENTID-0059",
    study: `study $59`,
    impression: `impression $59`,
    reportedBy: `reportedBy-$59`,
    reportedAt: "2026-09-04",
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0060",
    orderId: "ORDERID-0060",
    patientId: "PATIENTID-0060",
    study: `study $60`,
    impression: `impression $60`,
    reportedBy: `reportedBy-$60`,
    reportedAt: "2026-09-05",
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findRadiologyReportsById(records, id) {
  return records.find(record => record.reportId === id) ?? null;
}
export function filterRadiologyReports(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchRadiologyReports(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortRadiologyReports(records, field = "reportId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateRadiologyReports(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeRadiologyReports(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateRadiologyReports(records, id, patch = {}) {
  return records.map(record => record.reportId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeRadiologyReports(records, id) {
  return records.filter(record => record.reportId !== id);
}
export function upsertRadiologyReports(records, record) {
  const existing = findRadiologyReportsById(records, record.reportId);
  return existing ? updateRadiologyReports(records, record.reportId, record) : [...records, normalizeRadiologyReports(record)];
}
export function groupRadiologyReportsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countRadiologyReportsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupRadiologyReportsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapRadiologyReportsToOptions(records, labelField = "orderId") {
  return records.map(record => ({ value: record.reportId, label: String(record[labelField] ?? record.reportId) }));
}
export function mergeRadiologyReportsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.reportId === record.reportId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditRadiologyReportsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateRadiologyReportsCompleteness(record = {}) {
  const required = ["reportId", "orderId", "patientId", "study", "impression"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1RadiologyReports(record = {}) {
  const score = [record.orderId, record.patientId].filter(Boolean).length;
  return { rule: "radiology_reports-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2RadiologyReports(record = {}) {
  const score = [record.patientId, record.study].filter(Boolean).length;
  return { rule: "radiology_reports-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3RadiologyReports(record = {}) {
  const score = [record.study, record.impression].filter(Boolean).length;
  return { rule: "radiology_reports-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4RadiologyReports(record = {}) {
  const score = [record.impression, record.reportedBy].filter(Boolean).length;
  return { rule: "radiology_reports-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5RadiologyReports(record = {}) {
  const score = [record.reportedBy, record.reportedAt].filter(Boolean).length;
  return { rule: "radiology_reports-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6RadiologyReports(record = {}) {
  const score = [record.reportedAt, record.reportId].filter(Boolean).length;
  return { rule: "radiology_reports-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7RadiologyReports(record = {}) {
  const score = [record.reportId, record.orderId].filter(Boolean).length;
  return { rule: "radiology_reports-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8RadiologyReports(record = {}) {
  const score = [record.orderId, record.patientId].filter(Boolean).length;
  return { rule: "radiology_reports-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9RadiologyReports(record = {}) {
  const score = [record.patientId, record.study].filter(Boolean).length;
  return { rule: "radiology_reports-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10RadiologyReports(record = {}) {
  const score = [record.study, record.impression].filter(Boolean).length;
  return { rule: "radiology_reports-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11RadiologyReports(record = {}) {
  const score = [record.impression, record.reportedBy].filter(Boolean).length;
  return { rule: "radiology_reports-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12RadiologyReports(record = {}) {
  const score = [record.reportedBy, record.reportedAt].filter(Boolean).length;
  return { rule: "radiology_reports-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
