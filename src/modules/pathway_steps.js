/** PathwaySteps domain service for VitaCare healthcare operations. */
export const PathwayStepsFields = ["stepId", "pathwayId", "sequence", "name", "ownerRole", "dueAfterDays", "status"];
export const PathwayStepsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createPathwaySteps(input = {}) {
  const now = new Date().toISOString();
  return {
    stepId: input.stepId ?? null,
    pathwayId: input.pathwayId ?? null,
    sequence: input.sequence ?? null,
    name: input.name ?? null,
    ownerRole: input.ownerRole ?? null,
    dueAfterDays: input.dueAfterDays ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizePathwaySteps(record = {}) {
  const normalized = createPathwaySteps(record);
  if (typeof normalized.stepId === "string") normalized.stepId = normalized.stepId.trim();
  if (typeof normalized.pathwayId === "string") normalized.pathwayId = normalized.pathwayId.trim();
  if (typeof normalized.sequence === "string") normalized.sequence = normalized.sequence.trim();
  if (typeof normalized.name === "string") normalized.name = normalized.name.trim();
  if (typeof normalized.ownerRole === "string") normalized.ownerRole = normalized.ownerRole.trim();
  if (typeof normalized.dueAfterDays === "string") normalized.dueAfterDays = normalized.dueAfterDays.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validatePathwaySteps(record = {}) {
  const errors = {};
  if (record.stepId === null || record.stepId === undefined || record.stepId === "") errors.stepId = "stepId is required";
  if (record.pathwayId === null || record.pathwayId === undefined || record.pathwayId === "") errors.pathwayId = "pathwayId is required";
  if (record.sequence === null || record.sequence === undefined || record.sequence === "") errors.sequence = "sequence is required";
  if (record.name === null || record.name === undefined || record.name === "") errors.name = "name is required";
  if (record.ownerRole === null || record.ownerRole === undefined || record.ownerRole === "") errors.ownerRole = "ownerRole is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const samplePathwayStepsRecords = [
  {
    stepId: "STEPID-0001",
    pathwayId: "PATHWAYID-0001",
    sequence: `sequence-$1`,
    name: `name $1`,
    ownerRole: `ownerRole-$1`,
    dueAfterDays: `dueAfterDays-$1`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0002",
    pathwayId: "PATHWAYID-0002",
    sequence: `sequence-$2`,
    name: `name $2`,
    ownerRole: `ownerRole-$2`,
    dueAfterDays: `dueAfterDays-$2`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0003",
    pathwayId: "PATHWAYID-0003",
    sequence: `sequence-$3`,
    name: `name $3`,
    ownerRole: `ownerRole-$3`,
    dueAfterDays: `dueAfterDays-$3`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0004",
    pathwayId: "PATHWAYID-0004",
    sequence: `sequence-$4`,
    name: `name $4`,
    ownerRole: `ownerRole-$4`,
    dueAfterDays: `dueAfterDays-$4`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0005",
    pathwayId: "PATHWAYID-0005",
    sequence: `sequence-$5`,
    name: `name $5`,
    ownerRole: `ownerRole-$5`,
    dueAfterDays: `dueAfterDays-$5`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0006",
    pathwayId: "PATHWAYID-0006",
    sequence: `sequence-$6`,
    name: `name $6`,
    ownerRole: `ownerRole-$6`,
    dueAfterDays: `dueAfterDays-$6`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0007",
    pathwayId: "PATHWAYID-0007",
    sequence: `sequence-$7`,
    name: `name $7`,
    ownerRole: `ownerRole-$7`,
    dueAfterDays: `dueAfterDays-$7`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0008",
    pathwayId: "PATHWAYID-0008",
    sequence: `sequence-$8`,
    name: `name $8`,
    ownerRole: `ownerRole-$8`,
    dueAfterDays: `dueAfterDays-$8`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0009",
    pathwayId: "PATHWAYID-0009",
    sequence: `sequence-$9`,
    name: `name $9`,
    ownerRole: `ownerRole-$9`,
    dueAfterDays: `dueAfterDays-$9`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0010",
    pathwayId: "PATHWAYID-0010",
    sequence: `sequence-$10`,
    name: `name $10`,
    ownerRole: `ownerRole-$10`,
    dueAfterDays: `dueAfterDays-$10`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0011",
    pathwayId: "PATHWAYID-0011",
    sequence: `sequence-$11`,
    name: `name $11`,
    ownerRole: `ownerRole-$11`,
    dueAfterDays: `dueAfterDays-$11`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0012",
    pathwayId: "PATHWAYID-0012",
    sequence: `sequence-$12`,
    name: `name $12`,
    ownerRole: `ownerRole-$12`,
    dueAfterDays: `dueAfterDays-$12`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0013",
    pathwayId: "PATHWAYID-0013",
    sequence: `sequence-$13`,
    name: `name $13`,
    ownerRole: `ownerRole-$13`,
    dueAfterDays: `dueAfterDays-$13`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0014",
    pathwayId: "PATHWAYID-0014",
    sequence: `sequence-$14`,
    name: `name $14`,
    ownerRole: `ownerRole-$14`,
    dueAfterDays: `dueAfterDays-$14`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0015",
    pathwayId: "PATHWAYID-0015",
    sequence: `sequence-$15`,
    name: `name $15`,
    ownerRole: `ownerRole-$15`,
    dueAfterDays: `dueAfterDays-$15`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0016",
    pathwayId: "PATHWAYID-0016",
    sequence: `sequence-$16`,
    name: `name $16`,
    ownerRole: `ownerRole-$16`,
    dueAfterDays: `dueAfterDays-$16`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0017",
    pathwayId: "PATHWAYID-0017",
    sequence: `sequence-$17`,
    name: `name $17`,
    ownerRole: `ownerRole-$17`,
    dueAfterDays: `dueAfterDays-$17`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0018",
    pathwayId: "PATHWAYID-0018",
    sequence: `sequence-$18`,
    name: `name $18`,
    ownerRole: `ownerRole-$18`,
    dueAfterDays: `dueAfterDays-$18`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0019",
    pathwayId: "PATHWAYID-0019",
    sequence: `sequence-$19`,
    name: `name $19`,
    ownerRole: `ownerRole-$19`,
    dueAfterDays: `dueAfterDays-$19`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0020",
    pathwayId: "PATHWAYID-0020",
    sequence: `sequence-$20`,
    name: `name $20`,
    ownerRole: `ownerRole-$20`,
    dueAfterDays: `dueAfterDays-$20`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0021",
    pathwayId: "PATHWAYID-0021",
    sequence: `sequence-$21`,
    name: `name $21`,
    ownerRole: `ownerRole-$21`,
    dueAfterDays: `dueAfterDays-$21`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0022",
    pathwayId: "PATHWAYID-0022",
    sequence: `sequence-$22`,
    name: `name $22`,
    ownerRole: `ownerRole-$22`,
    dueAfterDays: `dueAfterDays-$22`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0023",
    pathwayId: "PATHWAYID-0023",
    sequence: `sequence-$23`,
    name: `name $23`,
    ownerRole: `ownerRole-$23`,
    dueAfterDays: `dueAfterDays-$23`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0024",
    pathwayId: "PATHWAYID-0024",
    sequence: `sequence-$24`,
    name: `name $24`,
    ownerRole: `ownerRole-$24`,
    dueAfterDays: `dueAfterDays-$24`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0025",
    pathwayId: "PATHWAYID-0025",
    sequence: `sequence-$25`,
    name: `name $25`,
    ownerRole: `ownerRole-$25`,
    dueAfterDays: `dueAfterDays-$25`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0026",
    pathwayId: "PATHWAYID-0026",
    sequence: `sequence-$26`,
    name: `name $26`,
    ownerRole: `ownerRole-$26`,
    dueAfterDays: `dueAfterDays-$26`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0027",
    pathwayId: "PATHWAYID-0027",
    sequence: `sequence-$27`,
    name: `name $27`,
    ownerRole: `ownerRole-$27`,
    dueAfterDays: `dueAfterDays-$27`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0028",
    pathwayId: "PATHWAYID-0028",
    sequence: `sequence-$28`,
    name: `name $28`,
    ownerRole: `ownerRole-$28`,
    dueAfterDays: `dueAfterDays-$28`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0029",
    pathwayId: "PATHWAYID-0029",
    sequence: `sequence-$29`,
    name: `name $29`,
    ownerRole: `ownerRole-$29`,
    dueAfterDays: `dueAfterDays-$29`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0030",
    pathwayId: "PATHWAYID-0030",
    sequence: `sequence-$30`,
    name: `name $30`,
    ownerRole: `ownerRole-$30`,
    dueAfterDays: `dueAfterDays-$30`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0031",
    pathwayId: "PATHWAYID-0031",
    sequence: `sequence-$31`,
    name: `name $31`,
    ownerRole: `ownerRole-$31`,
    dueAfterDays: `dueAfterDays-$31`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0032",
    pathwayId: "PATHWAYID-0032",
    sequence: `sequence-$32`,
    name: `name $32`,
    ownerRole: `ownerRole-$32`,
    dueAfterDays: `dueAfterDays-$32`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0033",
    pathwayId: "PATHWAYID-0033",
    sequence: `sequence-$33`,
    name: `name $33`,
    ownerRole: `ownerRole-$33`,
    dueAfterDays: `dueAfterDays-$33`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0034",
    pathwayId: "PATHWAYID-0034",
    sequence: `sequence-$34`,
    name: `name $34`,
    ownerRole: `ownerRole-$34`,
    dueAfterDays: `dueAfterDays-$34`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0035",
    pathwayId: "PATHWAYID-0035",
    sequence: `sequence-$35`,
    name: `name $35`,
    ownerRole: `ownerRole-$35`,
    dueAfterDays: `dueAfterDays-$35`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0036",
    pathwayId: "PATHWAYID-0036",
    sequence: `sequence-$36`,
    name: `name $36`,
    ownerRole: `ownerRole-$36`,
    dueAfterDays: `dueAfterDays-$36`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0037",
    pathwayId: "PATHWAYID-0037",
    sequence: `sequence-$37`,
    name: `name $37`,
    ownerRole: `ownerRole-$37`,
    dueAfterDays: `dueAfterDays-$37`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0038",
    pathwayId: "PATHWAYID-0038",
    sequence: `sequence-$38`,
    name: `name $38`,
    ownerRole: `ownerRole-$38`,
    dueAfterDays: `dueAfterDays-$38`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0039",
    pathwayId: "PATHWAYID-0039",
    sequence: `sequence-$39`,
    name: `name $39`,
    ownerRole: `ownerRole-$39`,
    dueAfterDays: `dueAfterDays-$39`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0040",
    pathwayId: "PATHWAYID-0040",
    sequence: `sequence-$40`,
    name: `name $40`,
    ownerRole: `ownerRole-$40`,
    dueAfterDays: `dueAfterDays-$40`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0041",
    pathwayId: "PATHWAYID-0041",
    sequence: `sequence-$41`,
    name: `name $41`,
    ownerRole: `ownerRole-$41`,
    dueAfterDays: `dueAfterDays-$41`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0042",
    pathwayId: "PATHWAYID-0042",
    sequence: `sequence-$42`,
    name: `name $42`,
    ownerRole: `ownerRole-$42`,
    dueAfterDays: `dueAfterDays-$42`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0043",
    pathwayId: "PATHWAYID-0043",
    sequence: `sequence-$43`,
    name: `name $43`,
    ownerRole: `ownerRole-$43`,
    dueAfterDays: `dueAfterDays-$43`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0044",
    pathwayId: "PATHWAYID-0044",
    sequence: `sequence-$44`,
    name: `name $44`,
    ownerRole: `ownerRole-$44`,
    dueAfterDays: `dueAfterDays-$44`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0045",
    pathwayId: "PATHWAYID-0045",
    sequence: `sequence-$45`,
    name: `name $45`,
    ownerRole: `ownerRole-$45`,
    dueAfterDays: `dueAfterDays-$45`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0046",
    pathwayId: "PATHWAYID-0046",
    sequence: `sequence-$46`,
    name: `name $46`,
    ownerRole: `ownerRole-$46`,
    dueAfterDays: `dueAfterDays-$46`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0047",
    pathwayId: "PATHWAYID-0047",
    sequence: `sequence-$47`,
    name: `name $47`,
    ownerRole: `ownerRole-$47`,
    dueAfterDays: `dueAfterDays-$47`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0048",
    pathwayId: "PATHWAYID-0048",
    sequence: `sequence-$48`,
    name: `name $48`,
    ownerRole: `ownerRole-$48`,
    dueAfterDays: `dueAfterDays-$48`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0049",
    pathwayId: "PATHWAYID-0049",
    sequence: `sequence-$49`,
    name: `name $49`,
    ownerRole: `ownerRole-$49`,
    dueAfterDays: `dueAfterDays-$49`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0050",
    pathwayId: "PATHWAYID-0050",
    sequence: `sequence-$50`,
    name: `name $50`,
    ownerRole: `ownerRole-$50`,
    dueAfterDays: `dueAfterDays-$50`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0051",
    pathwayId: "PATHWAYID-0051",
    sequence: `sequence-$51`,
    name: `name $51`,
    ownerRole: `ownerRole-$51`,
    dueAfterDays: `dueAfterDays-$51`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0052",
    pathwayId: "PATHWAYID-0052",
    sequence: `sequence-$52`,
    name: `name $52`,
    ownerRole: `ownerRole-$52`,
    dueAfterDays: `dueAfterDays-$52`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0053",
    pathwayId: "PATHWAYID-0053",
    sequence: `sequence-$53`,
    name: `name $53`,
    ownerRole: `ownerRole-$53`,
    dueAfterDays: `dueAfterDays-$53`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0054",
    pathwayId: "PATHWAYID-0054",
    sequence: `sequence-$54`,
    name: `name $54`,
    ownerRole: `ownerRole-$54`,
    dueAfterDays: `dueAfterDays-$54`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0055",
    pathwayId: "PATHWAYID-0055",
    sequence: `sequence-$55`,
    name: `name $55`,
    ownerRole: `ownerRole-$55`,
    dueAfterDays: `dueAfterDays-$55`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0056",
    pathwayId: "PATHWAYID-0056",
    sequence: `sequence-$56`,
    name: `name $56`,
    ownerRole: `ownerRole-$56`,
    dueAfterDays: `dueAfterDays-$56`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0057",
    pathwayId: "PATHWAYID-0057",
    sequence: `sequence-$57`,
    name: `name $57`,
    ownerRole: `ownerRole-$57`,
    dueAfterDays: `dueAfterDays-$57`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0058",
    pathwayId: "PATHWAYID-0058",
    sequence: `sequence-$58`,
    name: `name $58`,
    ownerRole: `ownerRole-$58`,
    dueAfterDays: `dueAfterDays-$58`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0059",
    pathwayId: "PATHWAYID-0059",
    sequence: `sequence-$59`,
    name: `name $59`,
    ownerRole: `ownerRole-$59`,
    dueAfterDays: `dueAfterDays-$59`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    stepId: "STEPID-0060",
    pathwayId: "PATHWAYID-0060",
    sequence: `sequence-$60`,
    name: `name $60`,
    ownerRole: `ownerRole-$60`,
    dueAfterDays: `dueAfterDays-$60`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findPathwayStepsById(records, id) {
  return records.find(record => record.stepId === id) ?? null;
}
export function filterPathwaySteps(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchPathwaySteps(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortPathwaySteps(records, field = "stepId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginatePathwaySteps(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizePathwaySteps(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updatePathwaySteps(records, id, patch = {}) {
  return records.map(record => record.stepId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removePathwaySteps(records, id) {
  return records.filter(record => record.stepId !== id);
}
export function upsertPathwaySteps(records, record) {
  const existing = findPathwayStepsById(records, record.stepId);
  return existing ? updatePathwaySteps(records, record.stepId, record) : [...records, normalizePathwaySteps(record)];
}
export function groupPathwayStepsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countPathwayStepsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupPathwayStepsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapPathwayStepsToOptions(records, labelField = "pathwayId") {
  return records.map(record => ({ value: record.stepId, label: String(record[labelField] ?? record.stepId) }));
}
export function mergePathwayStepsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.stepId === record.stepId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditPathwayStepsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculatePathwayStepsCompleteness(record = {}) {
  const required = ["stepId", "pathwayId", "sequence", "name", "ownerRole"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1PathwaySteps(record = {}) {
  const score = [record.pathwayId, record.sequence].filter(Boolean).length;
  return { rule: "pathway_steps-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2PathwaySteps(record = {}) {
  const score = [record.sequence, record.name].filter(Boolean).length;
  return { rule: "pathway_steps-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3PathwaySteps(record = {}) {
  const score = [record.name, record.ownerRole].filter(Boolean).length;
  return { rule: "pathway_steps-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4PathwaySteps(record = {}) {
  const score = [record.ownerRole, record.dueAfterDays].filter(Boolean).length;
  return { rule: "pathway_steps-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5PathwaySteps(record = {}) {
  const score = [record.dueAfterDays, record.status].filter(Boolean).length;
  return { rule: "pathway_steps-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6PathwaySteps(record = {}) {
  const score = [record.status, record.stepId].filter(Boolean).length;
  return { rule: "pathway_steps-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7PathwaySteps(record = {}) {
  const score = [record.stepId, record.pathwayId].filter(Boolean).length;
  return { rule: "pathway_steps-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8PathwaySteps(record = {}) {
  const score = [record.pathwayId, record.sequence].filter(Boolean).length;
  return { rule: "pathway_steps-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9PathwaySteps(record = {}) {
  const score = [record.sequence, record.name].filter(Boolean).length;
  return { rule: "pathway_steps-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10PathwaySteps(record = {}) {
  const score = [record.name, record.ownerRole].filter(Boolean).length;
  return { rule: "pathway_steps-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11PathwaySteps(record = {}) {
  const score = [record.ownerRole, record.dueAfterDays].filter(Boolean).length;
  return { rule: "pathway_steps-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12PathwaySteps(record = {}) {
  const score = [record.dueAfterDays, record.status].filter(Boolean).length;
  return { rule: "pathway_steps-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
