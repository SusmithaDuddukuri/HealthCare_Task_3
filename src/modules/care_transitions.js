/** CareTransitions domain service for VitaCare healthcare operations. */
export const CareTransitionsFields = ["transitionId", "patientId", "fromUnit", "toUnit", "initiatedAt", "completedAt", "status"];
export const CareTransitionsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createCareTransitions(input = {}) {
  const now = new Date().toISOString();
  return {
    transitionId: input.transitionId ?? null,
    patientId: input.patientId ?? null,
    fromUnit: input.fromUnit ?? null,
    toUnit: input.toUnit ?? null,
    initiatedAt: input.initiatedAt ?? null,
    completedAt: input.completedAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeCareTransitions(record = {}) {
  const normalized = createCareTransitions(record);
  if (typeof normalized.transitionId === "string") normalized.transitionId = normalized.transitionId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.fromUnit === "string") normalized.fromUnit = normalized.fromUnit.trim();
  if (typeof normalized.toUnit === "string") normalized.toUnit = normalized.toUnit.trim();
  if (typeof normalized.initiatedAt === "string") normalized.initiatedAt = normalized.initiatedAt.trim();
  if (typeof normalized.completedAt === "string") normalized.completedAt = normalized.completedAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateCareTransitions(record = {}) {
  const errors = {};
  if (record.transitionId === null || record.transitionId === undefined || record.transitionId === "") errors.transitionId = "transitionId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.fromUnit === null || record.fromUnit === undefined || record.fromUnit === "") errors.fromUnit = "fromUnit is required";
  if (record.toUnit === null || record.toUnit === undefined || record.toUnit === "") errors.toUnit = "toUnit is required";
  if (record.initiatedAt === null || record.initiatedAt === undefined || record.initiatedAt === "") errors.initiatedAt = "initiatedAt is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleCareTransitionsRecords = [
  {
    transitionId: "TRANSITIONID-0001",
    patientId: "PATIENTID-0001",
    fromUnit: `fromUnit-$1`,
    toUnit: `toUnit-$1`,
    initiatedAt: "2026-09-02",
    completedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0002",
    patientId: "PATIENTID-0002",
    fromUnit: `fromUnit-$2`,
    toUnit: `toUnit-$2`,
    initiatedAt: "2026-09-03",
    completedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0003",
    patientId: "PATIENTID-0003",
    fromUnit: `fromUnit-$3`,
    toUnit: `toUnit-$3`,
    initiatedAt: "2026-09-04",
    completedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0004",
    patientId: "PATIENTID-0004",
    fromUnit: `fromUnit-$4`,
    toUnit: `toUnit-$4`,
    initiatedAt: "2026-09-05",
    completedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0005",
    patientId: "PATIENTID-0005",
    fromUnit: `fromUnit-$5`,
    toUnit: `toUnit-$5`,
    initiatedAt: "2026-09-06",
    completedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0006",
    patientId: "PATIENTID-0006",
    fromUnit: `fromUnit-$6`,
    toUnit: `toUnit-$6`,
    initiatedAt: "2026-09-07",
    completedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0007",
    patientId: "PATIENTID-0007",
    fromUnit: `fromUnit-$7`,
    toUnit: `toUnit-$7`,
    initiatedAt: "2026-09-08",
    completedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0008",
    patientId: "PATIENTID-0008",
    fromUnit: `fromUnit-$8`,
    toUnit: `toUnit-$8`,
    initiatedAt: "2026-09-09",
    completedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0009",
    patientId: "PATIENTID-0009",
    fromUnit: `fromUnit-$9`,
    toUnit: `toUnit-$9`,
    initiatedAt: "2026-09-10",
    completedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0010",
    patientId: "PATIENTID-0010",
    fromUnit: `fromUnit-$10`,
    toUnit: `toUnit-$10`,
    initiatedAt: "2026-09-11",
    completedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0011",
    patientId: "PATIENTID-0011",
    fromUnit: `fromUnit-$11`,
    toUnit: `toUnit-$11`,
    initiatedAt: "2026-09-12",
    completedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0012",
    patientId: "PATIENTID-0012",
    fromUnit: `fromUnit-$12`,
    toUnit: `toUnit-$12`,
    initiatedAt: "2026-09-13",
    completedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0013",
    patientId: "PATIENTID-0013",
    fromUnit: `fromUnit-$13`,
    toUnit: `toUnit-$13`,
    initiatedAt: "2026-09-14",
    completedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0014",
    patientId: "PATIENTID-0014",
    fromUnit: `fromUnit-$14`,
    toUnit: `toUnit-$14`,
    initiatedAt: "2026-09-15",
    completedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0015",
    patientId: "PATIENTID-0015",
    fromUnit: `fromUnit-$15`,
    toUnit: `toUnit-$15`,
    initiatedAt: "2026-09-16",
    completedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0016",
    patientId: "PATIENTID-0016",
    fromUnit: `fromUnit-$16`,
    toUnit: `toUnit-$16`,
    initiatedAt: "2026-09-17",
    completedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0017",
    patientId: "PATIENTID-0017",
    fromUnit: `fromUnit-$17`,
    toUnit: `toUnit-$17`,
    initiatedAt: "2026-09-18",
    completedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0018",
    patientId: "PATIENTID-0018",
    fromUnit: `fromUnit-$18`,
    toUnit: `toUnit-$18`,
    initiatedAt: "2026-09-19",
    completedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0019",
    patientId: "PATIENTID-0019",
    fromUnit: `fromUnit-$19`,
    toUnit: `toUnit-$19`,
    initiatedAt: "2026-09-20",
    completedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0020",
    patientId: "PATIENTID-0020",
    fromUnit: `fromUnit-$20`,
    toUnit: `toUnit-$20`,
    initiatedAt: "2026-09-21",
    completedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0021",
    patientId: "PATIENTID-0021",
    fromUnit: `fromUnit-$21`,
    toUnit: `toUnit-$21`,
    initiatedAt: "2026-09-22",
    completedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0022",
    patientId: "PATIENTID-0022",
    fromUnit: `fromUnit-$22`,
    toUnit: `toUnit-$22`,
    initiatedAt: "2026-09-23",
    completedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0023",
    patientId: "PATIENTID-0023",
    fromUnit: `fromUnit-$23`,
    toUnit: `toUnit-$23`,
    initiatedAt: "2026-09-24",
    completedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0024",
    patientId: "PATIENTID-0024",
    fromUnit: `fromUnit-$24`,
    toUnit: `toUnit-$24`,
    initiatedAt: "2026-09-25",
    completedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0025",
    patientId: "PATIENTID-0025",
    fromUnit: `fromUnit-$25`,
    toUnit: `toUnit-$25`,
    initiatedAt: "2026-09-26",
    completedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0026",
    patientId: "PATIENTID-0026",
    fromUnit: `fromUnit-$26`,
    toUnit: `toUnit-$26`,
    initiatedAt: "2026-09-27",
    completedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0027",
    patientId: "PATIENTID-0027",
    fromUnit: `fromUnit-$27`,
    toUnit: `toUnit-$27`,
    initiatedAt: "2026-09-28",
    completedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0028",
    patientId: "PATIENTID-0028",
    fromUnit: `fromUnit-$28`,
    toUnit: `toUnit-$28`,
    initiatedAt: "2026-09-01",
    completedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0029",
    patientId: "PATIENTID-0029",
    fromUnit: `fromUnit-$29`,
    toUnit: `toUnit-$29`,
    initiatedAt: "2026-09-02",
    completedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0030",
    patientId: "PATIENTID-0030",
    fromUnit: `fromUnit-$30`,
    toUnit: `toUnit-$30`,
    initiatedAt: "2026-09-03",
    completedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0031",
    patientId: "PATIENTID-0031",
    fromUnit: `fromUnit-$31`,
    toUnit: `toUnit-$31`,
    initiatedAt: "2026-09-04",
    completedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0032",
    patientId: "PATIENTID-0032",
    fromUnit: `fromUnit-$32`,
    toUnit: `toUnit-$32`,
    initiatedAt: "2026-09-05",
    completedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0033",
    patientId: "PATIENTID-0033",
    fromUnit: `fromUnit-$33`,
    toUnit: `toUnit-$33`,
    initiatedAt: "2026-09-06",
    completedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0034",
    patientId: "PATIENTID-0034",
    fromUnit: `fromUnit-$34`,
    toUnit: `toUnit-$34`,
    initiatedAt: "2026-09-07",
    completedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0035",
    patientId: "PATIENTID-0035",
    fromUnit: `fromUnit-$35`,
    toUnit: `toUnit-$35`,
    initiatedAt: "2026-09-08",
    completedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0036",
    patientId: "PATIENTID-0036",
    fromUnit: `fromUnit-$36`,
    toUnit: `toUnit-$36`,
    initiatedAt: "2026-09-09",
    completedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0037",
    patientId: "PATIENTID-0037",
    fromUnit: `fromUnit-$37`,
    toUnit: `toUnit-$37`,
    initiatedAt: "2026-09-10",
    completedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0038",
    patientId: "PATIENTID-0038",
    fromUnit: `fromUnit-$38`,
    toUnit: `toUnit-$38`,
    initiatedAt: "2026-09-11",
    completedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0039",
    patientId: "PATIENTID-0039",
    fromUnit: `fromUnit-$39`,
    toUnit: `toUnit-$39`,
    initiatedAt: "2026-09-12",
    completedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0040",
    patientId: "PATIENTID-0040",
    fromUnit: `fromUnit-$40`,
    toUnit: `toUnit-$40`,
    initiatedAt: "2026-09-13",
    completedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0041",
    patientId: "PATIENTID-0041",
    fromUnit: `fromUnit-$41`,
    toUnit: `toUnit-$41`,
    initiatedAt: "2026-09-14",
    completedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0042",
    patientId: "PATIENTID-0042",
    fromUnit: `fromUnit-$42`,
    toUnit: `toUnit-$42`,
    initiatedAt: "2026-09-15",
    completedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0043",
    patientId: "PATIENTID-0043",
    fromUnit: `fromUnit-$43`,
    toUnit: `toUnit-$43`,
    initiatedAt: "2026-09-16",
    completedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0044",
    patientId: "PATIENTID-0044",
    fromUnit: `fromUnit-$44`,
    toUnit: `toUnit-$44`,
    initiatedAt: "2026-09-17",
    completedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0045",
    patientId: "PATIENTID-0045",
    fromUnit: `fromUnit-$45`,
    toUnit: `toUnit-$45`,
    initiatedAt: "2026-09-18",
    completedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0046",
    patientId: "PATIENTID-0046",
    fromUnit: `fromUnit-$46`,
    toUnit: `toUnit-$46`,
    initiatedAt: "2026-09-19",
    completedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0047",
    patientId: "PATIENTID-0047",
    fromUnit: `fromUnit-$47`,
    toUnit: `toUnit-$47`,
    initiatedAt: "2026-09-20",
    completedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0048",
    patientId: "PATIENTID-0048",
    fromUnit: `fromUnit-$48`,
    toUnit: `toUnit-$48`,
    initiatedAt: "2026-09-21",
    completedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0049",
    patientId: "PATIENTID-0049",
    fromUnit: `fromUnit-$49`,
    toUnit: `toUnit-$49`,
    initiatedAt: "2026-09-22",
    completedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0050",
    patientId: "PATIENTID-0050",
    fromUnit: `fromUnit-$50`,
    toUnit: `toUnit-$50`,
    initiatedAt: "2026-09-23",
    completedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0051",
    patientId: "PATIENTID-0051",
    fromUnit: `fromUnit-$51`,
    toUnit: `toUnit-$51`,
    initiatedAt: "2026-09-24",
    completedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0052",
    patientId: "PATIENTID-0052",
    fromUnit: `fromUnit-$52`,
    toUnit: `toUnit-$52`,
    initiatedAt: "2026-09-25",
    completedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0053",
    patientId: "PATIENTID-0053",
    fromUnit: `fromUnit-$53`,
    toUnit: `toUnit-$53`,
    initiatedAt: "2026-09-26",
    completedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0054",
    patientId: "PATIENTID-0054",
    fromUnit: `fromUnit-$54`,
    toUnit: `toUnit-$54`,
    initiatedAt: "2026-09-27",
    completedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0055",
    patientId: "PATIENTID-0055",
    fromUnit: `fromUnit-$55`,
    toUnit: `toUnit-$55`,
    initiatedAt: "2026-09-28",
    completedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0056",
    patientId: "PATIENTID-0056",
    fromUnit: `fromUnit-$56`,
    toUnit: `toUnit-$56`,
    initiatedAt: "2026-09-01",
    completedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0057",
    patientId: "PATIENTID-0057",
    fromUnit: `fromUnit-$57`,
    toUnit: `toUnit-$57`,
    initiatedAt: "2026-09-02",
    completedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0058",
    patientId: "PATIENTID-0058",
    fromUnit: `fromUnit-$58`,
    toUnit: `toUnit-$58`,
    initiatedAt: "2026-09-03",
    completedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0059",
    patientId: "PATIENTID-0059",
    fromUnit: `fromUnit-$59`,
    toUnit: `toUnit-$59`,
    initiatedAt: "2026-09-04",
    completedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    transitionId: "TRANSITIONID-0060",
    patientId: "PATIENTID-0060",
    fromUnit: `fromUnit-$60`,
    toUnit: `toUnit-$60`,
    initiatedAt: "2026-09-05",
    completedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findCareTransitionsById(records, id) {
  return records.find(record => record.transitionId === id) ?? null;
}
export function filterCareTransitions(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchCareTransitions(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortCareTransitions(records, field = "transitionId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateCareTransitions(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeCareTransitions(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateCareTransitions(records, id, patch = {}) {
  return records.map(record => record.transitionId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeCareTransitions(records, id) {
  return records.filter(record => record.transitionId !== id);
}
export function upsertCareTransitions(records, record) {
  const existing = findCareTransitionsById(records, record.transitionId);
  return existing ? updateCareTransitions(records, record.transitionId, record) : [...records, normalizeCareTransitions(record)];
}
export function groupCareTransitionsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countCareTransitionsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupCareTransitionsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapCareTransitionsToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.transitionId, label: String(record[labelField] ?? record.transitionId) }));
}
export function mergeCareTransitionsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.transitionId === record.transitionId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditCareTransitionsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateCareTransitionsCompleteness(record = {}) {
  const required = ["transitionId", "patientId", "fromUnit", "toUnit", "initiatedAt"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1CareTransitions(record = {}) {
  const score = [record.patientId, record.fromUnit].filter(Boolean).length;
  return { rule: "care_transitions-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2CareTransitions(record = {}) {
  const score = [record.fromUnit, record.toUnit].filter(Boolean).length;
  return { rule: "care_transitions-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3CareTransitions(record = {}) {
  const score = [record.toUnit, record.initiatedAt].filter(Boolean).length;
  return { rule: "care_transitions-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4CareTransitions(record = {}) {
  const score = [record.initiatedAt, record.completedAt].filter(Boolean).length;
  return { rule: "care_transitions-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5CareTransitions(record = {}) {
  const score = [record.completedAt, record.status].filter(Boolean).length;
  return { rule: "care_transitions-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6CareTransitions(record = {}) {
  const score = [record.status, record.transitionId].filter(Boolean).length;
  return { rule: "care_transitions-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7CareTransitions(record = {}) {
  const score = [record.transitionId, record.patientId].filter(Boolean).length;
  return { rule: "care_transitions-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8CareTransitions(record = {}) {
  const score = [record.patientId, record.fromUnit].filter(Boolean).length;
  return { rule: "care_transitions-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9CareTransitions(record = {}) {
  const score = [record.fromUnit, record.toUnit].filter(Boolean).length;
  return { rule: "care_transitions-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10CareTransitions(record = {}) {
  const score = [record.toUnit, record.initiatedAt].filter(Boolean).length;
  return { rule: "care_transitions-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11CareTransitions(record = {}) {
  const score = [record.initiatedAt, record.completedAt].filter(Boolean).length;
  return { rule: "care_transitions-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12CareTransitions(record = {}) {
  const score = [record.completedAt, record.status].filter(Boolean).length;
  return { rule: "care_transitions-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
