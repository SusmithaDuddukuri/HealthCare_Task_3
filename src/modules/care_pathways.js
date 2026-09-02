/** CarePathways domain service for VitaCare healthcare operations. */
export const CarePathwaysFields = ["pathwayId", "name", "condition", "version", "ownerId", "stepsCount", "status"];
export const CarePathwaysStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createCarePathways(input = {}) {
  const now = new Date().toISOString();
  return {
    pathwayId: input.pathwayId ?? null,
    name: input.name ?? null,
    condition: input.condition ?? null,
    version: input.version ?? null,
    ownerId: input.ownerId ?? null,
    stepsCount: input.stepsCount ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeCarePathways(record = {}) {
  const normalized = createCarePathways(record);
  if (typeof normalized.pathwayId === "string") normalized.pathwayId = normalized.pathwayId.trim();
  if (typeof normalized.name === "string") normalized.name = normalized.name.trim();
  if (typeof normalized.condition === "string") normalized.condition = normalized.condition.trim();
  if (typeof normalized.version === "string") normalized.version = normalized.version.trim();
  if (typeof normalized.ownerId === "string") normalized.ownerId = normalized.ownerId.trim();
  if (typeof normalized.stepsCount === "string") normalized.stepsCount = normalized.stepsCount.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateCarePathways(record = {}) {
  const errors = {};
  if (record.pathwayId === null || record.pathwayId === undefined || record.pathwayId === "") errors.pathwayId = "pathwayId is required";
  if (record.name === null || record.name === undefined || record.name === "") errors.name = "name is required";
  if (record.condition === null || record.condition === undefined || record.condition === "") errors.condition = "condition is required";
  if (record.version === null || record.version === undefined || record.version === "") errors.version = "version is required";
  if (record.ownerId === null || record.ownerId === undefined || record.ownerId === "") errors.ownerId = "ownerId is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleCarePathwaysRecords = [
  {
    pathwayId: "PATHWAYID-0001",
    name: `name $1`,
    condition: `condition $1`,
    version: `version-$1`,
    ownerId: "OWNERID-0001",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0002",
    name: `name $2`,
    condition: `condition $2`,
    version: `version-$2`,
    ownerId: "OWNERID-0002",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0003",
    name: `name $3`,
    condition: `condition $3`,
    version: `version-$3`,
    ownerId: "OWNERID-0003",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0004",
    name: `name $4`,
    condition: `condition $4`,
    version: `version-$4`,
    ownerId: "OWNERID-0004",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0005",
    name: `name $5`,
    condition: `condition $5`,
    version: `version-$5`,
    ownerId: "OWNERID-0005",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0006",
    name: `name $6`,
    condition: `condition $6`,
    version: `version-$6`,
    ownerId: "OWNERID-0006",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0007",
    name: `name $7`,
    condition: `condition $7`,
    version: `version-$7`,
    ownerId: "OWNERID-0007",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0008",
    name: `name $8`,
    condition: `condition $8`,
    version: `version-$8`,
    ownerId: "OWNERID-0008",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0009",
    name: `name $9`,
    condition: `condition $9`,
    version: `version-$9`,
    ownerId: "OWNERID-0009",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0010",
    name: `name $10`,
    condition: `condition $10`,
    version: `version-$10`,
    ownerId: "OWNERID-0010",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0011",
    name: `name $11`,
    condition: `condition $11`,
    version: `version-$11`,
    ownerId: "OWNERID-0011",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0012",
    name: `name $12`,
    condition: `condition $12`,
    version: `version-$12`,
    ownerId: "OWNERID-0012",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0013",
    name: `name $13`,
    condition: `condition $13`,
    version: `version-$13`,
    ownerId: "OWNERID-0013",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0014",
    name: `name $14`,
    condition: `condition $14`,
    version: `version-$14`,
    ownerId: "OWNERID-0014",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0015",
    name: `name $15`,
    condition: `condition $15`,
    version: `version-$15`,
    ownerId: "OWNERID-0015",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0016",
    name: `name $16`,
    condition: `condition $16`,
    version: `version-$16`,
    ownerId: "OWNERID-0016",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0017",
    name: `name $17`,
    condition: `condition $17`,
    version: `version-$17`,
    ownerId: "OWNERID-0017",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0018",
    name: `name $18`,
    condition: `condition $18`,
    version: `version-$18`,
    ownerId: "OWNERID-0018",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0019",
    name: `name $19`,
    condition: `condition $19`,
    version: `version-$19`,
    ownerId: "OWNERID-0019",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0020",
    name: `name $20`,
    condition: `condition $20`,
    version: `version-$20`,
    ownerId: "OWNERID-0020",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0021",
    name: `name $21`,
    condition: `condition $21`,
    version: `version-$21`,
    ownerId: "OWNERID-0021",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0022",
    name: `name $22`,
    condition: `condition $22`,
    version: `version-$22`,
    ownerId: "OWNERID-0022",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0023",
    name: `name $23`,
    condition: `condition $23`,
    version: `version-$23`,
    ownerId: "OWNERID-0023",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0024",
    name: `name $24`,
    condition: `condition $24`,
    version: `version-$24`,
    ownerId: "OWNERID-0024",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0025",
    name: `name $25`,
    condition: `condition $25`,
    version: `version-$25`,
    ownerId: "OWNERID-0025",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0026",
    name: `name $26`,
    condition: `condition $26`,
    version: `version-$26`,
    ownerId: "OWNERID-0026",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0027",
    name: `name $27`,
    condition: `condition $27`,
    version: `version-$27`,
    ownerId: "OWNERID-0027",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0028",
    name: `name $28`,
    condition: `condition $28`,
    version: `version-$28`,
    ownerId: "OWNERID-0028",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0029",
    name: `name $29`,
    condition: `condition $29`,
    version: `version-$29`,
    ownerId: "OWNERID-0029",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0030",
    name: `name $30`,
    condition: `condition $30`,
    version: `version-$30`,
    ownerId: "OWNERID-0030",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0031",
    name: `name $31`,
    condition: `condition $31`,
    version: `version-$31`,
    ownerId: "OWNERID-0031",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0032",
    name: `name $32`,
    condition: `condition $32`,
    version: `version-$32`,
    ownerId: "OWNERID-0032",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0033",
    name: `name $33`,
    condition: `condition $33`,
    version: `version-$33`,
    ownerId: "OWNERID-0033",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0034",
    name: `name $34`,
    condition: `condition $34`,
    version: `version-$34`,
    ownerId: "OWNERID-0034",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0035",
    name: `name $35`,
    condition: `condition $35`,
    version: `version-$35`,
    ownerId: "OWNERID-0035",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0036",
    name: `name $36`,
    condition: `condition $36`,
    version: `version-$36`,
    ownerId: "OWNERID-0036",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0037",
    name: `name $37`,
    condition: `condition $37`,
    version: `version-$37`,
    ownerId: "OWNERID-0037",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0038",
    name: `name $38`,
    condition: `condition $38`,
    version: `version-$38`,
    ownerId: "OWNERID-0038",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0039",
    name: `name $39`,
    condition: `condition $39`,
    version: `version-$39`,
    ownerId: "OWNERID-0039",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0040",
    name: `name $40`,
    condition: `condition $40`,
    version: `version-$40`,
    ownerId: "OWNERID-0040",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0041",
    name: `name $41`,
    condition: `condition $41`,
    version: `version-$41`,
    ownerId: "OWNERID-0041",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0042",
    name: `name $42`,
    condition: `condition $42`,
    version: `version-$42`,
    ownerId: "OWNERID-0042",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0043",
    name: `name $43`,
    condition: `condition $43`,
    version: `version-$43`,
    ownerId: "OWNERID-0043",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0044",
    name: `name $44`,
    condition: `condition $44`,
    version: `version-$44`,
    ownerId: "OWNERID-0044",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0045",
    name: `name $45`,
    condition: `condition $45`,
    version: `version-$45`,
    ownerId: "OWNERID-0045",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0046",
    name: `name $46`,
    condition: `condition $46`,
    version: `version-$46`,
    ownerId: "OWNERID-0046",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0047",
    name: `name $47`,
    condition: `condition $47`,
    version: `version-$47`,
    ownerId: "OWNERID-0047",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0048",
    name: `name $48`,
    condition: `condition $48`,
    version: `version-$48`,
    ownerId: "OWNERID-0048",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0049",
    name: `name $49`,
    condition: `condition $49`,
    version: `version-$49`,
    ownerId: "OWNERID-0049",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0050",
    name: `name $50`,
    condition: `condition $50`,
    version: `version-$50`,
    ownerId: "OWNERID-0050",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0051",
    name: `name $51`,
    condition: `condition $51`,
    version: `version-$51`,
    ownerId: "OWNERID-0051",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0052",
    name: `name $52`,
    condition: `condition $52`,
    version: `version-$52`,
    ownerId: "OWNERID-0052",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0053",
    name: `name $53`,
    condition: `condition $53`,
    version: `version-$53`,
    ownerId: "OWNERID-0053",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0054",
    name: `name $54`,
    condition: `condition $54`,
    version: `version-$54`,
    ownerId: "OWNERID-0054",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0055",
    name: `name $55`,
    condition: `condition $55`,
    version: `version-$55`,
    ownerId: "OWNERID-0055",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0056",
    name: `name $56`,
    condition: `condition $56`,
    version: `version-$56`,
    ownerId: "OWNERID-0056",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0057",
    name: `name $57`,
    condition: `condition $57`,
    version: `version-$57`,
    ownerId: "OWNERID-0057",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0058",
    name: `name $58`,
    condition: `condition $58`,
    version: `version-$58`,
    ownerId: "OWNERID-0058",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0059",
    name: `name $59`,
    condition: `condition $59`,
    version: `version-$59`,
    ownerId: "OWNERID-0059",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    pathwayId: "PATHWAYID-0060",
    name: `name $60`,
    condition: `condition $60`,
    version: `version-$60`,
    ownerId: "OWNERID-0060",
    stepsCount: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findCarePathwaysById(records, id) {
  return records.find(record => record.pathwayId === id) ?? null;
}
export function filterCarePathways(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchCarePathways(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortCarePathways(records, field = "pathwayId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateCarePathways(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeCarePathways(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateCarePathways(records, id, patch = {}) {
  return records.map(record => record.pathwayId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeCarePathways(records, id) {
  return records.filter(record => record.pathwayId !== id);
}
export function upsertCarePathways(records, record) {
  const existing = findCarePathwaysById(records, record.pathwayId);
  return existing ? updateCarePathways(records, record.pathwayId, record) : [...records, normalizeCarePathways(record)];
}
export function groupCarePathwaysBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countCarePathwaysBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupCarePathwaysBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapCarePathwaysToOptions(records, labelField = "name") {
  return records.map(record => ({ value: record.pathwayId, label: String(record[labelField] ?? record.pathwayId) }));
}
export function mergeCarePathwaysLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.pathwayId === record.pathwayId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditCarePathwaysChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateCarePathwaysCompleteness(record = {}) {
  const required = ["pathwayId", "name", "condition", "version", "ownerId"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1CarePathways(record = {}) {
  const score = [record.name, record.condition].filter(Boolean).length;
  return { rule: "care_pathways-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2CarePathways(record = {}) {
  const score = [record.condition, record.version].filter(Boolean).length;
  return { rule: "care_pathways-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3CarePathways(record = {}) {
  const score = [record.version, record.ownerId].filter(Boolean).length;
  return { rule: "care_pathways-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4CarePathways(record = {}) {
  const score = [record.ownerId, record.stepsCount].filter(Boolean).length;
  return { rule: "care_pathways-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5CarePathways(record = {}) {
  const score = [record.stepsCount, record.status].filter(Boolean).length;
  return { rule: "care_pathways-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6CarePathways(record = {}) {
  const score = [record.status, record.pathwayId].filter(Boolean).length;
  return { rule: "care_pathways-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7CarePathways(record = {}) {
  const score = [record.pathwayId, record.name].filter(Boolean).length;
  return { rule: "care_pathways-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8CarePathways(record = {}) {
  const score = [record.name, record.condition].filter(Boolean).length;
  return { rule: "care_pathways-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9CarePathways(record = {}) {
  const score = [record.condition, record.version].filter(Boolean).length;
  return { rule: "care_pathways-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10CarePathways(record = {}) {
  const score = [record.version, record.ownerId].filter(Boolean).length;
  return { rule: "care_pathways-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11CarePathways(record = {}) {
  const score = [record.ownerId, record.stepsCount].filter(Boolean).length;
  return { rule: "care_pathways-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12CarePathways(record = {}) {
  const score = [record.stepsCount, record.status].filter(Boolean).length;
  return { rule: "care_pathways-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
