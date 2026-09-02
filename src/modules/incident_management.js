/** IncidentManagement domain service for VitaCare healthcare operations. */
export const IncidentManagementFields = ["incidentId", "title", "severity", "departmentId", "reportedAt", "resolvedAt", "status"];
export const IncidentManagementStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createIncidentManagement(input = {}) {
  const now = new Date().toISOString();
  return {
    incidentId: input.incidentId ?? null,
    title: input.title ?? null,
    severity: input.severity ?? null,
    departmentId: input.departmentId ?? null,
    reportedAt: input.reportedAt ?? null,
    resolvedAt: input.resolvedAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeIncidentManagement(record = {}) {
  const normalized = createIncidentManagement(record);
  if (typeof normalized.incidentId === "string") normalized.incidentId = normalized.incidentId.trim();
  if (typeof normalized.title === "string") normalized.title = normalized.title.trim();
  if (typeof normalized.severity === "string") normalized.severity = normalized.severity.trim();
  if (typeof normalized.departmentId === "string") normalized.departmentId = normalized.departmentId.trim();
  if (typeof normalized.reportedAt === "string") normalized.reportedAt = normalized.reportedAt.trim();
  if (typeof normalized.resolvedAt === "string") normalized.resolvedAt = normalized.resolvedAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateIncidentManagement(record = {}) {
  const errors = {};
  if (record.incidentId === null || record.incidentId === undefined || record.incidentId === "") errors.incidentId = "incidentId is required";
  if (record.title === null || record.title === undefined || record.title === "") errors.title = "title is required";
  if (record.severity === null || record.severity === undefined || record.severity === "") errors.severity = "severity is required";
  if (record.departmentId === null || record.departmentId === undefined || record.departmentId === "") errors.departmentId = "departmentId is required";
  if (record.reportedAt === null || record.reportedAt === undefined || record.reportedAt === "") errors.reportedAt = "reportedAt is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleIncidentManagementRecords = [
  {
    incidentId: "INCIDENTID-0001",
    title: `title $1`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0001",
    reportedAt: "2026-09-02",
    resolvedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0002",
    title: `title $2`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0002",
    reportedAt: "2026-09-03",
    resolvedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0003",
    title: `title $3`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0003",
    reportedAt: "2026-09-04",
    resolvedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0004",
    title: `title $4`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0004",
    reportedAt: "2026-09-05",
    resolvedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0005",
    title: `title $5`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0005",
    reportedAt: "2026-09-06",
    resolvedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0006",
    title: `title $6`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0006",
    reportedAt: "2026-09-07",
    resolvedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0007",
    title: `title $7`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0007",
    reportedAt: "2026-09-08",
    resolvedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0008",
    title: `title $8`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0008",
    reportedAt: "2026-09-09",
    resolvedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0009",
    title: `title $9`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0009",
    reportedAt: "2026-09-10",
    resolvedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0010",
    title: `title $10`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0010",
    reportedAt: "2026-09-11",
    resolvedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0011",
    title: `title $11`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0011",
    reportedAt: "2026-09-12",
    resolvedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0012",
    title: `title $12`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0012",
    reportedAt: "2026-09-13",
    resolvedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0013",
    title: `title $13`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0013",
    reportedAt: "2026-09-14",
    resolvedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0014",
    title: `title $14`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0014",
    reportedAt: "2026-09-15",
    resolvedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0015",
    title: `title $15`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0015",
    reportedAt: "2026-09-16",
    resolvedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0016",
    title: `title $16`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0016",
    reportedAt: "2026-09-17",
    resolvedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0017",
    title: `title $17`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0017",
    reportedAt: "2026-09-18",
    resolvedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0018",
    title: `title $18`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0018",
    reportedAt: "2026-09-19",
    resolvedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0019",
    title: `title $19`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0019",
    reportedAt: "2026-09-20",
    resolvedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0020",
    title: `title $20`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0020",
    reportedAt: "2026-09-21",
    resolvedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0021",
    title: `title $21`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0021",
    reportedAt: "2026-09-22",
    resolvedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0022",
    title: `title $22`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0022",
    reportedAt: "2026-09-23",
    resolvedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0023",
    title: `title $23`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0023",
    reportedAt: "2026-09-24",
    resolvedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0024",
    title: `title $24`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0024",
    reportedAt: "2026-09-25",
    resolvedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0025",
    title: `title $25`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0025",
    reportedAt: "2026-09-26",
    resolvedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0026",
    title: `title $26`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0026",
    reportedAt: "2026-09-27",
    resolvedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0027",
    title: `title $27`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0027",
    reportedAt: "2026-09-28",
    resolvedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0028",
    title: `title $28`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0028",
    reportedAt: "2026-09-01",
    resolvedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0029",
    title: `title $29`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0029",
    reportedAt: "2026-09-02",
    resolvedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0030",
    title: `title $30`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0030",
    reportedAt: "2026-09-03",
    resolvedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0031",
    title: `title $31`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0031",
    reportedAt: "2026-09-04",
    resolvedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0032",
    title: `title $32`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0032",
    reportedAt: "2026-09-05",
    resolvedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0033",
    title: `title $33`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0033",
    reportedAt: "2026-09-06",
    resolvedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0034",
    title: `title $34`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0034",
    reportedAt: "2026-09-07",
    resolvedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0035",
    title: `title $35`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0035",
    reportedAt: "2026-09-08",
    resolvedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0036",
    title: `title $36`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0036",
    reportedAt: "2026-09-09",
    resolvedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0037",
    title: `title $37`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0037",
    reportedAt: "2026-09-10",
    resolvedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0038",
    title: `title $38`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0038",
    reportedAt: "2026-09-11",
    resolvedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0039",
    title: `title $39`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0039",
    reportedAt: "2026-09-12",
    resolvedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0040",
    title: `title $40`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0040",
    reportedAt: "2026-09-13",
    resolvedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0041",
    title: `title $41`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0041",
    reportedAt: "2026-09-14",
    resolvedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0042",
    title: `title $42`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0042",
    reportedAt: "2026-09-15",
    resolvedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0043",
    title: `title $43`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0043",
    reportedAt: "2026-09-16",
    resolvedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0044",
    title: `title $44`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0044",
    reportedAt: "2026-09-17",
    resolvedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0045",
    title: `title $45`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0045",
    reportedAt: "2026-09-18",
    resolvedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0046",
    title: `title $46`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0046",
    reportedAt: "2026-09-19",
    resolvedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0047",
    title: `title $47`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0047",
    reportedAt: "2026-09-20",
    resolvedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0048",
    title: `title $48`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0048",
    reportedAt: "2026-09-21",
    resolvedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0049",
    title: `title $49`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0049",
    reportedAt: "2026-09-22",
    resolvedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0050",
    title: `title $50`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0050",
    reportedAt: "2026-09-23",
    resolvedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0051",
    title: `title $51`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0051",
    reportedAt: "2026-09-24",
    resolvedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0052",
    title: `title $52`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0052",
    reportedAt: "2026-09-25",
    resolvedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0053",
    title: `title $53`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0053",
    reportedAt: "2026-09-26",
    resolvedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0054",
    title: `title $54`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0054",
    reportedAt: "2026-09-27",
    resolvedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0055",
    title: `title $55`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0055",
    reportedAt: "2026-09-28",
    resolvedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0056",
    title: `title $56`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0056",
    reportedAt: "2026-09-01",
    resolvedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0057",
    title: `title $57`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0057",
    reportedAt: "2026-09-02",
    resolvedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0058",
    title: `title $58`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0058",
    reportedAt: "2026-09-03",
    resolvedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0059",
    title: `title $59`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0059",
    reportedAt: "2026-09-04",
    resolvedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    incidentId: "INCIDENTID-0060",
    title: `title $60`,
    severity: ["Low","Medium","High","Critical"][i % 4],
    departmentId: "DEPARTMENTID-0060",
    reportedAt: "2026-09-05",
    resolvedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findIncidentManagementById(records, id) {
  return records.find(record => record.incidentId === id) ?? null;
}
export function filterIncidentManagement(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchIncidentManagement(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortIncidentManagement(records, field = "incidentId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateIncidentManagement(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeIncidentManagement(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateIncidentManagement(records, id, patch = {}) {
  return records.map(record => record.incidentId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeIncidentManagement(records, id) {
  return records.filter(record => record.incidentId !== id);
}
export function upsertIncidentManagement(records, record) {
  const existing = findIncidentManagementById(records, record.incidentId);
  return existing ? updateIncidentManagement(records, record.incidentId, record) : [...records, normalizeIncidentManagement(record)];
}
export function groupIncidentManagementBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countIncidentManagementBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupIncidentManagementBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapIncidentManagementToOptions(records, labelField = "title") {
  return records.map(record => ({ value: record.incidentId, label: String(record[labelField] ?? record.incidentId) }));
}
export function mergeIncidentManagementLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.incidentId === record.incidentId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditIncidentManagementChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateIncidentManagementCompleteness(record = {}) {
  const required = ["incidentId", "title", "severity", "departmentId", "reportedAt"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1IncidentManagement(record = {}) {
  const score = [record.title, record.severity].filter(Boolean).length;
  return { rule: "incident_management-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2IncidentManagement(record = {}) {
  const score = [record.severity, record.departmentId].filter(Boolean).length;
  return { rule: "incident_management-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3IncidentManagement(record = {}) {
  const score = [record.departmentId, record.reportedAt].filter(Boolean).length;
  return { rule: "incident_management-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4IncidentManagement(record = {}) {
  const score = [record.reportedAt, record.resolvedAt].filter(Boolean).length;
  return { rule: "incident_management-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5IncidentManagement(record = {}) {
  const score = [record.resolvedAt, record.status].filter(Boolean).length;
  return { rule: "incident_management-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6IncidentManagement(record = {}) {
  const score = [record.status, record.incidentId].filter(Boolean).length;
  return { rule: "incident_management-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7IncidentManagement(record = {}) {
  const score = [record.incidentId, record.title].filter(Boolean).length;
  return { rule: "incident_management-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8IncidentManagement(record = {}) {
  const score = [record.title, record.severity].filter(Boolean).length;
  return { rule: "incident_management-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9IncidentManagement(record = {}) {
  const score = [record.severity, record.departmentId].filter(Boolean).length;
  return { rule: "incident_management-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10IncidentManagement(record = {}) {
  const score = [record.departmentId, record.reportedAt].filter(Boolean).length;
  return { rule: "incident_management-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11IncidentManagement(record = {}) {
  const score = [record.reportedAt, record.resolvedAt].filter(Boolean).length;
  return { rule: "incident_management-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12IncidentManagement(record = {}) {
  const score = [record.resolvedAt, record.status].filter(Boolean).length;
  return { rule: "incident_management-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
