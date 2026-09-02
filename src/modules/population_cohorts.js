/** PopulationCohorts domain service for VitaCare healthcare operations. */
export const PopulationCohortsFields = ["cohortId", "name", "criteria", "memberCount", "ownerId", "createdAt", "status"];
export const PopulationCohortsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createPopulationCohorts(input = {}) {
  const now = new Date().toISOString();
  return {
    cohortId: input.cohortId ?? null,
    name: input.name ?? null,
    criteria: input.criteria ?? null,
    memberCount: input.memberCount ?? null,
    ownerId: input.ownerId ?? null,
    createdAt: input.createdAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizePopulationCohorts(record = {}) {
  const normalized = createPopulationCohorts(record);
  if (typeof normalized.cohortId === "string") normalized.cohortId = normalized.cohortId.trim();
  if (typeof normalized.name === "string") normalized.name = normalized.name.trim();
  if (typeof normalized.criteria === "string") normalized.criteria = normalized.criteria.trim();
  if (typeof normalized.memberCount === "string") normalized.memberCount = normalized.memberCount.trim();
  if (typeof normalized.ownerId === "string") normalized.ownerId = normalized.ownerId.trim();
  if (typeof normalized.createdAt === "string") normalized.createdAt = normalized.createdAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validatePopulationCohorts(record = {}) {
  const errors = {};
  if (record.cohortId === null || record.cohortId === undefined || record.cohortId === "") errors.cohortId = "cohortId is required";
  if (record.name === null || record.name === undefined || record.name === "") errors.name = "name is required";
  if (record.criteria === null || record.criteria === undefined || record.criteria === "") errors.criteria = "criteria is required";
  if (record.memberCount === null || record.memberCount === undefined || record.memberCount === "") errors.memberCount = "memberCount is required";
  if (record.ownerId === null || record.ownerId === undefined || record.ownerId === "") errors.ownerId = "ownerId is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const samplePopulationCohortsRecords = [
  {
    cohortId: "COHORTID-0001",
    name: `name $1`,
    criteria: `criteria-$1`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0001",
    createdAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0002",
    name: `name $2`,
    criteria: `criteria-$2`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0002",
    createdAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0003",
    name: `name $3`,
    criteria: `criteria-$3`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0003",
    createdAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0004",
    name: `name $4`,
    criteria: `criteria-$4`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0004",
    createdAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0005",
    name: `name $5`,
    criteria: `criteria-$5`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0005",
    createdAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0006",
    name: `name $6`,
    criteria: `criteria-$6`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0006",
    createdAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0007",
    name: `name $7`,
    criteria: `criteria-$7`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0007",
    createdAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0008",
    name: `name $8`,
    criteria: `criteria-$8`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0008",
    createdAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0009",
    name: `name $9`,
    criteria: `criteria-$9`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0009",
    createdAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0010",
    name: `name $10`,
    criteria: `criteria-$10`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0010",
    createdAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0011",
    name: `name $11`,
    criteria: `criteria-$11`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0011",
    createdAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0012",
    name: `name $12`,
    criteria: `criteria-$12`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0012",
    createdAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0013",
    name: `name $13`,
    criteria: `criteria-$13`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0013",
    createdAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0014",
    name: `name $14`,
    criteria: `criteria-$14`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0014",
    createdAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0015",
    name: `name $15`,
    criteria: `criteria-$15`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0015",
    createdAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0016",
    name: `name $16`,
    criteria: `criteria-$16`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0016",
    createdAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0017",
    name: `name $17`,
    criteria: `criteria-$17`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0017",
    createdAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0018",
    name: `name $18`,
    criteria: `criteria-$18`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0018",
    createdAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0019",
    name: `name $19`,
    criteria: `criteria-$19`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0019",
    createdAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0020",
    name: `name $20`,
    criteria: `criteria-$20`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0020",
    createdAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0021",
    name: `name $21`,
    criteria: `criteria-$21`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0021",
    createdAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0022",
    name: `name $22`,
    criteria: `criteria-$22`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0022",
    createdAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0023",
    name: `name $23`,
    criteria: `criteria-$23`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0023",
    createdAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0024",
    name: `name $24`,
    criteria: `criteria-$24`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0024",
    createdAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0025",
    name: `name $25`,
    criteria: `criteria-$25`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0025",
    createdAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0026",
    name: `name $26`,
    criteria: `criteria-$26`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0026",
    createdAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0027",
    name: `name $27`,
    criteria: `criteria-$27`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0027",
    createdAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0028",
    name: `name $28`,
    criteria: `criteria-$28`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0028",
    createdAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0029",
    name: `name $29`,
    criteria: `criteria-$29`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0029",
    createdAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0030",
    name: `name $30`,
    criteria: `criteria-$30`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0030",
    createdAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0031",
    name: `name $31`,
    criteria: `criteria-$31`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0031",
    createdAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0032",
    name: `name $32`,
    criteria: `criteria-$32`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0032",
    createdAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0033",
    name: `name $33`,
    criteria: `criteria-$33`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0033",
    createdAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0034",
    name: `name $34`,
    criteria: `criteria-$34`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0034",
    createdAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0035",
    name: `name $35`,
    criteria: `criteria-$35`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0035",
    createdAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0036",
    name: `name $36`,
    criteria: `criteria-$36`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0036",
    createdAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0037",
    name: `name $37`,
    criteria: `criteria-$37`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0037",
    createdAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0038",
    name: `name $38`,
    criteria: `criteria-$38`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0038",
    createdAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0039",
    name: `name $39`,
    criteria: `criteria-$39`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0039",
    createdAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0040",
    name: `name $40`,
    criteria: `criteria-$40`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0040",
    createdAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0041",
    name: `name $41`,
    criteria: `criteria-$41`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0041",
    createdAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0042",
    name: `name $42`,
    criteria: `criteria-$42`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0042",
    createdAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0043",
    name: `name $43`,
    criteria: `criteria-$43`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0043",
    createdAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0044",
    name: `name $44`,
    criteria: `criteria-$44`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0044",
    createdAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0045",
    name: `name $45`,
    criteria: `criteria-$45`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0045",
    createdAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0046",
    name: `name $46`,
    criteria: `criteria-$46`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0046",
    createdAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0047",
    name: `name $47`,
    criteria: `criteria-$47`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0047",
    createdAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0048",
    name: `name $48`,
    criteria: `criteria-$48`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0048",
    createdAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0049",
    name: `name $49`,
    criteria: `criteria-$49`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0049",
    createdAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0050",
    name: `name $50`,
    criteria: `criteria-$50`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0050",
    createdAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0051",
    name: `name $51`,
    criteria: `criteria-$51`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0051",
    createdAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0052",
    name: `name $52`,
    criteria: `criteria-$52`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0052",
    createdAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0053",
    name: `name $53`,
    criteria: `criteria-$53`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0053",
    createdAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0054",
    name: `name $54`,
    criteria: `criteria-$54`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0054",
    createdAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0055",
    name: `name $55`,
    criteria: `criteria-$55`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0055",
    createdAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0056",
    name: `name $56`,
    criteria: `criteria-$56`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0056",
    createdAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0057",
    name: `name $57`,
    criteria: `criteria-$57`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0057",
    createdAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0058",
    name: `name $58`,
    criteria: `criteria-$58`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0058",
    createdAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0059",
    name: `name $59`,
    criteria: `criteria-$59`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0059",
    createdAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    cohortId: "COHORTID-0060",
    name: `name $60`,
    criteria: `criteria-$60`,
    memberCount: (i % 20) + 1,
    ownerId: "OWNERID-0060",
    createdAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findPopulationCohortsById(records, id) {
  return records.find(record => record.cohortId === id) ?? null;
}
export function filterPopulationCohorts(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchPopulationCohorts(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortPopulationCohorts(records, field = "cohortId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginatePopulationCohorts(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizePopulationCohorts(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updatePopulationCohorts(records, id, patch = {}) {
  return records.map(record => record.cohortId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removePopulationCohorts(records, id) {
  return records.filter(record => record.cohortId !== id);
}
export function upsertPopulationCohorts(records, record) {
  const existing = findPopulationCohortsById(records, record.cohortId);
  return existing ? updatePopulationCohorts(records, record.cohortId, record) : [...records, normalizePopulationCohorts(record)];
}
export function groupPopulationCohortsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countPopulationCohortsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupPopulationCohortsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapPopulationCohortsToOptions(records, labelField = "name") {
  return records.map(record => ({ value: record.cohortId, label: String(record[labelField] ?? record.cohortId) }));
}
export function mergePopulationCohortsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.cohortId === record.cohortId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditPopulationCohortsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculatePopulationCohortsCompleteness(record = {}) {
  const required = ["cohortId", "name", "criteria", "memberCount", "ownerId"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1PopulationCohorts(record = {}) {
  const score = [record.name, record.criteria].filter(Boolean).length;
  return { rule: "population_cohorts-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2PopulationCohorts(record = {}) {
  const score = [record.criteria, record.memberCount].filter(Boolean).length;
  return { rule: "population_cohorts-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3PopulationCohorts(record = {}) {
  const score = [record.memberCount, record.ownerId].filter(Boolean).length;
  return { rule: "population_cohorts-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4PopulationCohorts(record = {}) {
  const score = [record.ownerId, record.createdAt].filter(Boolean).length;
  return { rule: "population_cohorts-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5PopulationCohorts(record = {}) {
  const score = [record.createdAt, record.status].filter(Boolean).length;
  return { rule: "population_cohorts-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6PopulationCohorts(record = {}) {
  const score = [record.status, record.cohortId].filter(Boolean).length;
  return { rule: "population_cohorts-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7PopulationCohorts(record = {}) {
  const score = [record.cohortId, record.name].filter(Boolean).length;
  return { rule: "population_cohorts-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8PopulationCohorts(record = {}) {
  const score = [record.name, record.criteria].filter(Boolean).length;
  return { rule: "population_cohorts-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9PopulationCohorts(record = {}) {
  const score = [record.criteria, record.memberCount].filter(Boolean).length;
  return { rule: "population_cohorts-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10PopulationCohorts(record = {}) {
  const score = [record.memberCount, record.ownerId].filter(Boolean).length;
  return { rule: "population_cohorts-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11PopulationCohorts(record = {}) {
  const score = [record.ownerId, record.createdAt].filter(Boolean).length;
  return { rule: "population_cohorts-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12PopulationCohorts(record = {}) {
  const score = [record.createdAt, record.status].filter(Boolean).length;
  return { rule: "population_cohorts-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
