/** RootCauseAnalysis domain service for VitaCare healthcare operations. */
export const RootCauseAnalysisFields = ["analysisId", "incidentId", "method", "rootCause", "ownerId", "completedAt", "status"];
export const RootCauseAnalysisStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createRootCauseAnalysis(input = {}) {
  const now = new Date().toISOString();
  return {
    analysisId: input.analysisId ?? null,
    incidentId: input.incidentId ?? null,
    method: input.method ?? null,
    rootCause: input.rootCause ?? null,
    ownerId: input.ownerId ?? null,
    completedAt: input.completedAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeRootCauseAnalysis(record = {}) {
  const normalized = createRootCauseAnalysis(record);
  if (typeof normalized.analysisId === "string") normalized.analysisId = normalized.analysisId.trim();
  if (typeof normalized.incidentId === "string") normalized.incidentId = normalized.incidentId.trim();
  if (typeof normalized.method === "string") normalized.method = normalized.method.trim();
  if (typeof normalized.rootCause === "string") normalized.rootCause = normalized.rootCause.trim();
  if (typeof normalized.ownerId === "string") normalized.ownerId = normalized.ownerId.trim();
  if (typeof normalized.completedAt === "string") normalized.completedAt = normalized.completedAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateRootCauseAnalysis(record = {}) {
  const errors = {};
  if (record.analysisId === null || record.analysisId === undefined || record.analysisId === "") errors.analysisId = "analysisId is required";
  if (record.incidentId === null || record.incidentId === undefined || record.incidentId === "") errors.incidentId = "incidentId is required";
  if (record.method === null || record.method === undefined || record.method === "") errors.method = "method is required";
  if (record.rootCause === null || record.rootCause === undefined || record.rootCause === "") errors.rootCause = "rootCause is required";
  if (record.ownerId === null || record.ownerId === undefined || record.ownerId === "") errors.ownerId = "ownerId is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleRootCauseAnalysisRecords = [
  {
    analysisId: "ANALYSISID-0001",
    incidentId: "INCIDENTID-0001",
    method: `method-$1`,
    rootCause: `rootCause $1`,
    ownerId: "OWNERID-0001",
    completedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0002",
    incidentId: "INCIDENTID-0002",
    method: `method-$2`,
    rootCause: `rootCause $2`,
    ownerId: "OWNERID-0002",
    completedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0003",
    incidentId: "INCIDENTID-0003",
    method: `method-$3`,
    rootCause: `rootCause $3`,
    ownerId: "OWNERID-0003",
    completedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0004",
    incidentId: "INCIDENTID-0004",
    method: `method-$4`,
    rootCause: `rootCause $4`,
    ownerId: "OWNERID-0004",
    completedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0005",
    incidentId: "INCIDENTID-0005",
    method: `method-$5`,
    rootCause: `rootCause $5`,
    ownerId: "OWNERID-0005",
    completedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0006",
    incidentId: "INCIDENTID-0006",
    method: `method-$6`,
    rootCause: `rootCause $6`,
    ownerId: "OWNERID-0006",
    completedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0007",
    incidentId: "INCIDENTID-0007",
    method: `method-$7`,
    rootCause: `rootCause $7`,
    ownerId: "OWNERID-0007",
    completedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0008",
    incidentId: "INCIDENTID-0008",
    method: `method-$8`,
    rootCause: `rootCause $8`,
    ownerId: "OWNERID-0008",
    completedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0009",
    incidentId: "INCIDENTID-0009",
    method: `method-$9`,
    rootCause: `rootCause $9`,
    ownerId: "OWNERID-0009",
    completedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0010",
    incidentId: "INCIDENTID-0010",
    method: `method-$10`,
    rootCause: `rootCause $10`,
    ownerId: "OWNERID-0010",
    completedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0011",
    incidentId: "INCIDENTID-0011",
    method: `method-$11`,
    rootCause: `rootCause $11`,
    ownerId: "OWNERID-0011",
    completedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0012",
    incidentId: "INCIDENTID-0012",
    method: `method-$12`,
    rootCause: `rootCause $12`,
    ownerId: "OWNERID-0012",
    completedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0013",
    incidentId: "INCIDENTID-0013",
    method: `method-$13`,
    rootCause: `rootCause $13`,
    ownerId: "OWNERID-0013",
    completedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0014",
    incidentId: "INCIDENTID-0014",
    method: `method-$14`,
    rootCause: `rootCause $14`,
    ownerId: "OWNERID-0014",
    completedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0015",
    incidentId: "INCIDENTID-0015",
    method: `method-$15`,
    rootCause: `rootCause $15`,
    ownerId: "OWNERID-0015",
    completedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0016",
    incidentId: "INCIDENTID-0016",
    method: `method-$16`,
    rootCause: `rootCause $16`,
    ownerId: "OWNERID-0016",
    completedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0017",
    incidentId: "INCIDENTID-0017",
    method: `method-$17`,
    rootCause: `rootCause $17`,
    ownerId: "OWNERID-0017",
    completedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0018",
    incidentId: "INCIDENTID-0018",
    method: `method-$18`,
    rootCause: `rootCause $18`,
    ownerId: "OWNERID-0018",
    completedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0019",
    incidentId: "INCIDENTID-0019",
    method: `method-$19`,
    rootCause: `rootCause $19`,
    ownerId: "OWNERID-0019",
    completedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0020",
    incidentId: "INCIDENTID-0020",
    method: `method-$20`,
    rootCause: `rootCause $20`,
    ownerId: "OWNERID-0020",
    completedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0021",
    incidentId: "INCIDENTID-0021",
    method: `method-$21`,
    rootCause: `rootCause $21`,
    ownerId: "OWNERID-0021",
    completedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0022",
    incidentId: "INCIDENTID-0022",
    method: `method-$22`,
    rootCause: `rootCause $22`,
    ownerId: "OWNERID-0022",
    completedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0023",
    incidentId: "INCIDENTID-0023",
    method: `method-$23`,
    rootCause: `rootCause $23`,
    ownerId: "OWNERID-0023",
    completedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0024",
    incidentId: "INCIDENTID-0024",
    method: `method-$24`,
    rootCause: `rootCause $24`,
    ownerId: "OWNERID-0024",
    completedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0025",
    incidentId: "INCIDENTID-0025",
    method: `method-$25`,
    rootCause: `rootCause $25`,
    ownerId: "OWNERID-0025",
    completedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0026",
    incidentId: "INCIDENTID-0026",
    method: `method-$26`,
    rootCause: `rootCause $26`,
    ownerId: "OWNERID-0026",
    completedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0027",
    incidentId: "INCIDENTID-0027",
    method: `method-$27`,
    rootCause: `rootCause $27`,
    ownerId: "OWNERID-0027",
    completedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0028",
    incidentId: "INCIDENTID-0028",
    method: `method-$28`,
    rootCause: `rootCause $28`,
    ownerId: "OWNERID-0028",
    completedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0029",
    incidentId: "INCIDENTID-0029",
    method: `method-$29`,
    rootCause: `rootCause $29`,
    ownerId: "OWNERID-0029",
    completedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0030",
    incidentId: "INCIDENTID-0030",
    method: `method-$30`,
    rootCause: `rootCause $30`,
    ownerId: "OWNERID-0030",
    completedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0031",
    incidentId: "INCIDENTID-0031",
    method: `method-$31`,
    rootCause: `rootCause $31`,
    ownerId: "OWNERID-0031",
    completedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0032",
    incidentId: "INCIDENTID-0032",
    method: `method-$32`,
    rootCause: `rootCause $32`,
    ownerId: "OWNERID-0032",
    completedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0033",
    incidentId: "INCIDENTID-0033",
    method: `method-$33`,
    rootCause: `rootCause $33`,
    ownerId: "OWNERID-0033",
    completedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0034",
    incidentId: "INCIDENTID-0034",
    method: `method-$34`,
    rootCause: `rootCause $34`,
    ownerId: "OWNERID-0034",
    completedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0035",
    incidentId: "INCIDENTID-0035",
    method: `method-$35`,
    rootCause: `rootCause $35`,
    ownerId: "OWNERID-0035",
    completedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0036",
    incidentId: "INCIDENTID-0036",
    method: `method-$36`,
    rootCause: `rootCause $36`,
    ownerId: "OWNERID-0036",
    completedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0037",
    incidentId: "INCIDENTID-0037",
    method: `method-$37`,
    rootCause: `rootCause $37`,
    ownerId: "OWNERID-0037",
    completedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0038",
    incidentId: "INCIDENTID-0038",
    method: `method-$38`,
    rootCause: `rootCause $38`,
    ownerId: "OWNERID-0038",
    completedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0039",
    incidentId: "INCIDENTID-0039",
    method: `method-$39`,
    rootCause: `rootCause $39`,
    ownerId: "OWNERID-0039",
    completedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0040",
    incidentId: "INCIDENTID-0040",
    method: `method-$40`,
    rootCause: `rootCause $40`,
    ownerId: "OWNERID-0040",
    completedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0041",
    incidentId: "INCIDENTID-0041",
    method: `method-$41`,
    rootCause: `rootCause $41`,
    ownerId: "OWNERID-0041",
    completedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0042",
    incidentId: "INCIDENTID-0042",
    method: `method-$42`,
    rootCause: `rootCause $42`,
    ownerId: "OWNERID-0042",
    completedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0043",
    incidentId: "INCIDENTID-0043",
    method: `method-$43`,
    rootCause: `rootCause $43`,
    ownerId: "OWNERID-0043",
    completedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0044",
    incidentId: "INCIDENTID-0044",
    method: `method-$44`,
    rootCause: `rootCause $44`,
    ownerId: "OWNERID-0044",
    completedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0045",
    incidentId: "INCIDENTID-0045",
    method: `method-$45`,
    rootCause: `rootCause $45`,
    ownerId: "OWNERID-0045",
    completedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0046",
    incidentId: "INCIDENTID-0046",
    method: `method-$46`,
    rootCause: `rootCause $46`,
    ownerId: "OWNERID-0046",
    completedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0047",
    incidentId: "INCIDENTID-0047",
    method: `method-$47`,
    rootCause: `rootCause $47`,
    ownerId: "OWNERID-0047",
    completedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0048",
    incidentId: "INCIDENTID-0048",
    method: `method-$48`,
    rootCause: `rootCause $48`,
    ownerId: "OWNERID-0048",
    completedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0049",
    incidentId: "INCIDENTID-0049",
    method: `method-$49`,
    rootCause: `rootCause $49`,
    ownerId: "OWNERID-0049",
    completedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0050",
    incidentId: "INCIDENTID-0050",
    method: `method-$50`,
    rootCause: `rootCause $50`,
    ownerId: "OWNERID-0050",
    completedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0051",
    incidentId: "INCIDENTID-0051",
    method: `method-$51`,
    rootCause: `rootCause $51`,
    ownerId: "OWNERID-0051",
    completedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0052",
    incidentId: "INCIDENTID-0052",
    method: `method-$52`,
    rootCause: `rootCause $52`,
    ownerId: "OWNERID-0052",
    completedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0053",
    incidentId: "INCIDENTID-0053",
    method: `method-$53`,
    rootCause: `rootCause $53`,
    ownerId: "OWNERID-0053",
    completedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0054",
    incidentId: "INCIDENTID-0054",
    method: `method-$54`,
    rootCause: `rootCause $54`,
    ownerId: "OWNERID-0054",
    completedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0055",
    incidentId: "INCIDENTID-0055",
    method: `method-$55`,
    rootCause: `rootCause $55`,
    ownerId: "OWNERID-0055",
    completedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0056",
    incidentId: "INCIDENTID-0056",
    method: `method-$56`,
    rootCause: `rootCause $56`,
    ownerId: "OWNERID-0056",
    completedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0057",
    incidentId: "INCIDENTID-0057",
    method: `method-$57`,
    rootCause: `rootCause $57`,
    ownerId: "OWNERID-0057",
    completedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0058",
    incidentId: "INCIDENTID-0058",
    method: `method-$58`,
    rootCause: `rootCause $58`,
    ownerId: "OWNERID-0058",
    completedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0059",
    incidentId: "INCIDENTID-0059",
    method: `method-$59`,
    rootCause: `rootCause $59`,
    ownerId: "OWNERID-0059",
    completedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    analysisId: "ANALYSISID-0060",
    incidentId: "INCIDENTID-0060",
    method: `method-$60`,
    rootCause: `rootCause $60`,
    ownerId: "OWNERID-0060",
    completedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findRootCauseAnalysisById(records, id) {
  return records.find(record => record.analysisId === id) ?? null;
}
export function filterRootCauseAnalysis(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchRootCauseAnalysis(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortRootCauseAnalysis(records, field = "analysisId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateRootCauseAnalysis(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeRootCauseAnalysis(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateRootCauseAnalysis(records, id, patch = {}) {
  return records.map(record => record.analysisId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeRootCauseAnalysis(records, id) {
  return records.filter(record => record.analysisId !== id);
}
export function upsertRootCauseAnalysis(records, record) {
  const existing = findRootCauseAnalysisById(records, record.analysisId);
  return existing ? updateRootCauseAnalysis(records, record.analysisId, record) : [...records, normalizeRootCauseAnalysis(record)];
}
export function groupRootCauseAnalysisBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countRootCauseAnalysisBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupRootCauseAnalysisBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapRootCauseAnalysisToOptions(records, labelField = "incidentId") {
  return records.map(record => ({ value: record.analysisId, label: String(record[labelField] ?? record.analysisId) }));
}
export function mergeRootCauseAnalysisLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.analysisId === record.analysisId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditRootCauseAnalysisChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateRootCauseAnalysisCompleteness(record = {}) {
  const required = ["analysisId", "incidentId", "method", "rootCause", "ownerId"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1RootCauseAnalysis(record = {}) {
  const score = [record.incidentId, record.method].filter(Boolean).length;
  return { rule: "root_cause_analysis-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2RootCauseAnalysis(record = {}) {
  const score = [record.method, record.rootCause].filter(Boolean).length;
  return { rule: "root_cause_analysis-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3RootCauseAnalysis(record = {}) {
  const score = [record.rootCause, record.ownerId].filter(Boolean).length;
  return { rule: "root_cause_analysis-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4RootCauseAnalysis(record = {}) {
  const score = [record.ownerId, record.completedAt].filter(Boolean).length;
  return { rule: "root_cause_analysis-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5RootCauseAnalysis(record = {}) {
  const score = [record.completedAt, record.status].filter(Boolean).length;
  return { rule: "root_cause_analysis-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6RootCauseAnalysis(record = {}) {
  const score = [record.status, record.analysisId].filter(Boolean).length;
  return { rule: "root_cause_analysis-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7RootCauseAnalysis(record = {}) {
  const score = [record.analysisId, record.incidentId].filter(Boolean).length;
  return { rule: "root_cause_analysis-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8RootCauseAnalysis(record = {}) {
  const score = [record.incidentId, record.method].filter(Boolean).length;
  return { rule: "root_cause_analysis-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9RootCauseAnalysis(record = {}) {
  const score = [record.method, record.rootCause].filter(Boolean).length;
  return { rule: "root_cause_analysis-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10RootCauseAnalysis(record = {}) {
  const score = [record.rootCause, record.ownerId].filter(Boolean).length;
  return { rule: "root_cause_analysis-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11RootCauseAnalysis(record = {}) {
  const score = [record.ownerId, record.completedAt].filter(Boolean).length;
  return { rule: "root_cause_analysis-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12RootCauseAnalysis(record = {}) {
  const score = [record.completedAt, record.status].filter(Boolean).length;
  return { rule: "root_cause_analysis-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
