/** Reports domain service for VitaCare healthcare operations. */
export const ReportsFields = ["reportId", "name", "type", "periodStart", "periodEnd", "ownerId", "status"];
export const ReportsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createReports(input = {}) {
  const now = new Date().toISOString();
  return {
    reportId: input.reportId ?? null,
    name: input.name ?? null,
    type: input.type ?? null,
    periodStart: input.periodStart ?? null,
    periodEnd: input.periodEnd ?? null,
    ownerId: input.ownerId ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeReports(record = {}) {
  const normalized = createReports(record);
  if (typeof normalized.reportId === "string") normalized.reportId = normalized.reportId.trim();
  if (typeof normalized.name === "string") normalized.name = normalized.name.trim();
  if (typeof normalized.type === "string") normalized.type = normalized.type.trim();
  if (typeof normalized.periodStart === "string") normalized.periodStart = normalized.periodStart.trim();
  if (typeof normalized.periodEnd === "string") normalized.periodEnd = normalized.periodEnd.trim();
  if (typeof normalized.ownerId === "string") normalized.ownerId = normalized.ownerId.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateReports(record = {}) {
  const errors = {};
  if (record.reportId === null || record.reportId === undefined || record.reportId === "") errors.reportId = "reportId is required";
  if (record.name === null || record.name === undefined || record.name === "") errors.name = "name is required";
  if (record.type === null || record.type === undefined || record.type === "") errors.type = "type is required";
  if (record.periodStart === null || record.periodStart === undefined || record.periodStart === "") errors.periodStart = "periodStart is required";
  if (record.periodEnd === null || record.periodEnd === undefined || record.periodEnd === "") errors.periodEnd = "periodEnd is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleReportsRecords = [
  {
    reportId: "REPORTID-0001",
    name: `name $1`,
    type: `type $1`,
    periodStart: "2026-09-02",
    periodEnd: "2026-09-02",
    ownerId: "OWNERID-0001",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0002",
    name: `name $2`,
    type: `type $2`,
    periodStart: "2026-09-03",
    periodEnd: "2026-09-03",
    ownerId: "OWNERID-0002",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0003",
    name: `name $3`,
    type: `type $3`,
    periodStart: "2026-09-04",
    periodEnd: "2026-09-04",
    ownerId: "OWNERID-0003",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0004",
    name: `name $4`,
    type: `type $4`,
    periodStart: "2026-09-05",
    periodEnd: "2026-09-05",
    ownerId: "OWNERID-0004",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0005",
    name: `name $5`,
    type: `type $5`,
    periodStart: "2026-09-06",
    periodEnd: "2026-09-06",
    ownerId: "OWNERID-0005",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0006",
    name: `name $6`,
    type: `type $6`,
    periodStart: "2026-09-07",
    periodEnd: "2026-09-07",
    ownerId: "OWNERID-0006",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0007",
    name: `name $7`,
    type: `type $7`,
    periodStart: "2026-09-08",
    periodEnd: "2026-09-08",
    ownerId: "OWNERID-0007",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0008",
    name: `name $8`,
    type: `type $8`,
    periodStart: "2026-09-09",
    periodEnd: "2026-09-09",
    ownerId: "OWNERID-0008",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0009",
    name: `name $9`,
    type: `type $9`,
    periodStart: "2026-09-10",
    periodEnd: "2026-09-10",
    ownerId: "OWNERID-0009",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0010",
    name: `name $10`,
    type: `type $10`,
    periodStart: "2026-09-11",
    periodEnd: "2026-09-11",
    ownerId: "OWNERID-0010",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0011",
    name: `name $11`,
    type: `type $11`,
    periodStart: "2026-09-12",
    periodEnd: "2026-09-12",
    ownerId: "OWNERID-0011",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0012",
    name: `name $12`,
    type: `type $12`,
    periodStart: "2026-09-13",
    periodEnd: "2026-09-13",
    ownerId: "OWNERID-0012",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0013",
    name: `name $13`,
    type: `type $13`,
    periodStart: "2026-09-14",
    periodEnd: "2026-09-14",
    ownerId: "OWNERID-0013",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0014",
    name: `name $14`,
    type: `type $14`,
    periodStart: "2026-09-15",
    periodEnd: "2026-09-15",
    ownerId: "OWNERID-0014",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0015",
    name: `name $15`,
    type: `type $15`,
    periodStart: "2026-09-16",
    periodEnd: "2026-09-16",
    ownerId: "OWNERID-0015",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0016",
    name: `name $16`,
    type: `type $16`,
    periodStart: "2026-09-17",
    periodEnd: "2026-09-17",
    ownerId: "OWNERID-0016",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0017",
    name: `name $17`,
    type: `type $17`,
    periodStart: "2026-09-18",
    periodEnd: "2026-09-18",
    ownerId: "OWNERID-0017",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0018",
    name: `name $18`,
    type: `type $18`,
    periodStart: "2026-09-19",
    periodEnd: "2026-09-19",
    ownerId: "OWNERID-0018",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0019",
    name: `name $19`,
    type: `type $19`,
    periodStart: "2026-09-20",
    periodEnd: "2026-09-20",
    ownerId: "OWNERID-0019",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0020",
    name: `name $20`,
    type: `type $20`,
    periodStart: "2026-09-21",
    periodEnd: "2026-09-21",
    ownerId: "OWNERID-0020",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0021",
    name: `name $21`,
    type: `type $21`,
    periodStart: "2026-09-22",
    periodEnd: "2026-09-22",
    ownerId: "OWNERID-0021",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0022",
    name: `name $22`,
    type: `type $22`,
    periodStart: "2026-09-23",
    periodEnd: "2026-09-23",
    ownerId: "OWNERID-0022",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0023",
    name: `name $23`,
    type: `type $23`,
    periodStart: "2026-09-24",
    periodEnd: "2026-09-24",
    ownerId: "OWNERID-0023",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0024",
    name: `name $24`,
    type: `type $24`,
    periodStart: "2026-09-25",
    periodEnd: "2026-09-25",
    ownerId: "OWNERID-0024",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0025",
    name: `name $25`,
    type: `type $25`,
    periodStart: "2026-09-26",
    periodEnd: "2026-09-26",
    ownerId: "OWNERID-0025",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0026",
    name: `name $26`,
    type: `type $26`,
    periodStart: "2026-09-27",
    periodEnd: "2026-09-27",
    ownerId: "OWNERID-0026",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0027",
    name: `name $27`,
    type: `type $27`,
    periodStart: "2026-09-28",
    periodEnd: "2026-09-28",
    ownerId: "OWNERID-0027",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0028",
    name: `name $28`,
    type: `type $28`,
    periodStart: "2026-09-01",
    periodEnd: "2026-09-01",
    ownerId: "OWNERID-0028",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0029",
    name: `name $29`,
    type: `type $29`,
    periodStart: "2026-09-02",
    periodEnd: "2026-09-02",
    ownerId: "OWNERID-0029",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0030",
    name: `name $30`,
    type: `type $30`,
    periodStart: "2026-09-03",
    periodEnd: "2026-09-03",
    ownerId: "OWNERID-0030",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0031",
    name: `name $31`,
    type: `type $31`,
    periodStart: "2026-09-04",
    periodEnd: "2026-09-04",
    ownerId: "OWNERID-0031",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0032",
    name: `name $32`,
    type: `type $32`,
    periodStart: "2026-09-05",
    periodEnd: "2026-09-05",
    ownerId: "OWNERID-0032",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0033",
    name: `name $33`,
    type: `type $33`,
    periodStart: "2026-09-06",
    periodEnd: "2026-09-06",
    ownerId: "OWNERID-0033",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0034",
    name: `name $34`,
    type: `type $34`,
    periodStart: "2026-09-07",
    periodEnd: "2026-09-07",
    ownerId: "OWNERID-0034",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0035",
    name: `name $35`,
    type: `type $35`,
    periodStart: "2026-09-08",
    periodEnd: "2026-09-08",
    ownerId: "OWNERID-0035",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0036",
    name: `name $36`,
    type: `type $36`,
    periodStart: "2026-09-09",
    periodEnd: "2026-09-09",
    ownerId: "OWNERID-0036",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0037",
    name: `name $37`,
    type: `type $37`,
    periodStart: "2026-09-10",
    periodEnd: "2026-09-10",
    ownerId: "OWNERID-0037",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0038",
    name: `name $38`,
    type: `type $38`,
    periodStart: "2026-09-11",
    periodEnd: "2026-09-11",
    ownerId: "OWNERID-0038",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0039",
    name: `name $39`,
    type: `type $39`,
    periodStart: "2026-09-12",
    periodEnd: "2026-09-12",
    ownerId: "OWNERID-0039",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0040",
    name: `name $40`,
    type: `type $40`,
    periodStart: "2026-09-13",
    periodEnd: "2026-09-13",
    ownerId: "OWNERID-0040",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0041",
    name: `name $41`,
    type: `type $41`,
    periodStart: "2026-09-14",
    periodEnd: "2026-09-14",
    ownerId: "OWNERID-0041",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0042",
    name: `name $42`,
    type: `type $42`,
    periodStart: "2026-09-15",
    periodEnd: "2026-09-15",
    ownerId: "OWNERID-0042",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0043",
    name: `name $43`,
    type: `type $43`,
    periodStart: "2026-09-16",
    periodEnd: "2026-09-16",
    ownerId: "OWNERID-0043",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0044",
    name: `name $44`,
    type: `type $44`,
    periodStart: "2026-09-17",
    periodEnd: "2026-09-17",
    ownerId: "OWNERID-0044",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0045",
    name: `name $45`,
    type: `type $45`,
    periodStart: "2026-09-18",
    periodEnd: "2026-09-18",
    ownerId: "OWNERID-0045",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0046",
    name: `name $46`,
    type: `type $46`,
    periodStart: "2026-09-19",
    periodEnd: "2026-09-19",
    ownerId: "OWNERID-0046",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0047",
    name: `name $47`,
    type: `type $47`,
    periodStart: "2026-09-20",
    periodEnd: "2026-09-20",
    ownerId: "OWNERID-0047",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0048",
    name: `name $48`,
    type: `type $48`,
    periodStart: "2026-09-21",
    periodEnd: "2026-09-21",
    ownerId: "OWNERID-0048",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0049",
    name: `name $49`,
    type: `type $49`,
    periodStart: "2026-09-22",
    periodEnd: "2026-09-22",
    ownerId: "OWNERID-0049",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0050",
    name: `name $50`,
    type: `type $50`,
    periodStart: "2026-09-23",
    periodEnd: "2026-09-23",
    ownerId: "OWNERID-0050",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0051",
    name: `name $51`,
    type: `type $51`,
    periodStart: "2026-09-24",
    periodEnd: "2026-09-24",
    ownerId: "OWNERID-0051",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0052",
    name: `name $52`,
    type: `type $52`,
    periodStart: "2026-09-25",
    periodEnd: "2026-09-25",
    ownerId: "OWNERID-0052",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0053",
    name: `name $53`,
    type: `type $53`,
    periodStart: "2026-09-26",
    periodEnd: "2026-09-26",
    ownerId: "OWNERID-0053",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0054",
    name: `name $54`,
    type: `type $54`,
    periodStart: "2026-09-27",
    periodEnd: "2026-09-27",
    ownerId: "OWNERID-0054",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0055",
    name: `name $55`,
    type: `type $55`,
    periodStart: "2026-09-28",
    periodEnd: "2026-09-28",
    ownerId: "OWNERID-0055",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0056",
    name: `name $56`,
    type: `type $56`,
    periodStart: "2026-09-01",
    periodEnd: "2026-09-01",
    ownerId: "OWNERID-0056",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0057",
    name: `name $57`,
    type: `type $57`,
    periodStart: "2026-09-02",
    periodEnd: "2026-09-02",
    ownerId: "OWNERID-0057",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0058",
    name: `name $58`,
    type: `type $58`,
    periodStart: "2026-09-03",
    periodEnd: "2026-09-03",
    ownerId: "OWNERID-0058",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0059",
    name: `name $59`,
    type: `type $59`,
    periodStart: "2026-09-04",
    periodEnd: "2026-09-04",
    ownerId: "OWNERID-0059",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    reportId: "REPORTID-0060",
    name: `name $60`,
    type: `type $60`,
    periodStart: "2026-09-05",
    periodEnd: "2026-09-05",
    ownerId: "OWNERID-0060",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findReportsById(records, id) {
  return records.find(record => record.reportId === id) ?? null;
}
export function filterReports(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchReports(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortReports(records, field = "reportId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateReports(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeReports(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateReports(records, id, patch = {}) {
  return records.map(record => record.reportId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeReports(records, id) {
  return records.filter(record => record.reportId !== id);
}
export function upsertReports(records, record) {
  const existing = findReportsById(records, record.reportId);
  return existing ? updateReports(records, record.reportId, record) : [...records, normalizeReports(record)];
}
export function groupReportsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countReportsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupReportsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapReportsToOptions(records, labelField = "name") {
  return records.map(record => ({ value: record.reportId, label: String(record[labelField] ?? record.reportId) }));
}
export function mergeReportsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.reportId === record.reportId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditReportsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateReportsCompleteness(record = {}) {
  const required = ["reportId", "name", "type", "periodStart", "periodEnd"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Reports(record = {}) {
  const score = [record.name, record.type].filter(Boolean).length;
  return { rule: "reports-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Reports(record = {}) {
  const score = [record.type, record.periodStart].filter(Boolean).length;
  return { rule: "reports-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Reports(record = {}) {
  const score = [record.periodStart, record.periodEnd].filter(Boolean).length;
  return { rule: "reports-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Reports(record = {}) {
  const score = [record.periodEnd, record.ownerId].filter(Boolean).length;
  return { rule: "reports-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Reports(record = {}) {
  const score = [record.ownerId, record.status].filter(Boolean).length;
  return { rule: "reports-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Reports(record = {}) {
  const score = [record.status, record.reportId].filter(Boolean).length;
  return { rule: "reports-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Reports(record = {}) {
  const score = [record.reportId, record.name].filter(Boolean).length;
  return { rule: "reports-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Reports(record = {}) {
  const score = [record.name, record.type].filter(Boolean).length;
  return { rule: "reports-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Reports(record = {}) {
  const score = [record.type, record.periodStart].filter(Boolean).length;
  return { rule: "reports-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Reports(record = {}) {
  const score = [record.periodStart, record.periodEnd].filter(Boolean).length;
  return { rule: "reports-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Reports(record = {}) {
  const score = [record.periodEnd, record.ownerId].filter(Boolean).length;
  return { rule: "reports-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Reports(record = {}) {
  const score = [record.ownerId, record.status].filter(Boolean).length;
  return { rule: "reports-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
