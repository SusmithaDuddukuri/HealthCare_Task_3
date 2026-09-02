/** ResourceAllocations domain service for VitaCare healthcare operations. */
export const ResourceAllocationsFields = ["allocationId", "resourceType", "resourceId", "departmentId", "quantity", "period", "status"];
export const ResourceAllocationsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createResourceAllocations(input = {}) {
  const now = new Date().toISOString();
  return {
    allocationId: input.allocationId ?? null,
    resourceType: input.resourceType ?? null,
    resourceId: input.resourceId ?? null,
    departmentId: input.departmentId ?? null,
    quantity: input.quantity ?? null,
    period: input.period ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeResourceAllocations(record = {}) {
  const normalized = createResourceAllocations(record);
  if (typeof normalized.allocationId === "string") normalized.allocationId = normalized.allocationId.trim();
  if (typeof normalized.resourceType === "string") normalized.resourceType = normalized.resourceType.trim();
  if (typeof normalized.resourceId === "string") normalized.resourceId = normalized.resourceId.trim();
  if (typeof normalized.departmentId === "string") normalized.departmentId = normalized.departmentId.trim();
  if (typeof normalized.quantity === "string") normalized.quantity = normalized.quantity.trim();
  if (typeof normalized.period === "string") normalized.period = normalized.period.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateResourceAllocations(record = {}) {
  const errors = {};
  if (record.allocationId === null || record.allocationId === undefined || record.allocationId === "") errors.allocationId = "allocationId is required";
  if (record.resourceType === null || record.resourceType === undefined || record.resourceType === "") errors.resourceType = "resourceType is required";
  if (record.resourceId === null || record.resourceId === undefined || record.resourceId === "") errors.resourceId = "resourceId is required";
  if (record.departmentId === null || record.departmentId === undefined || record.departmentId === "") errors.departmentId = "departmentId is required";
  if (record.quantity === null || record.quantity === undefined || record.quantity === "") errors.quantity = "quantity is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleResourceAllocationsRecords = [
  {
    allocationId: "ALLOCATIONID-0001",
    resourceType: `resourceType-$1`,
    resourceId: "RESOURCEID-0001",
    departmentId: "DEPARTMENTID-0001",
    quantity: (i % 20) + 1,
    period: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0002",
    resourceType: `resourceType-$2`,
    resourceId: "RESOURCEID-0002",
    departmentId: "DEPARTMENTID-0002",
    quantity: (i % 20) + 1,
    period: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0003",
    resourceType: `resourceType-$3`,
    resourceId: "RESOURCEID-0003",
    departmentId: "DEPARTMENTID-0003",
    quantity: (i % 20) + 1,
    period: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0004",
    resourceType: `resourceType-$4`,
    resourceId: "RESOURCEID-0004",
    departmentId: "DEPARTMENTID-0004",
    quantity: (i % 20) + 1,
    period: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0005",
    resourceType: `resourceType-$5`,
    resourceId: "RESOURCEID-0005",
    departmentId: "DEPARTMENTID-0005",
    quantity: (i % 20) + 1,
    period: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0006",
    resourceType: `resourceType-$6`,
    resourceId: "RESOURCEID-0006",
    departmentId: "DEPARTMENTID-0006",
    quantity: (i % 20) + 1,
    period: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0007",
    resourceType: `resourceType-$7`,
    resourceId: "RESOURCEID-0007",
    departmentId: "DEPARTMENTID-0007",
    quantity: (i % 20) + 1,
    period: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0008",
    resourceType: `resourceType-$8`,
    resourceId: "RESOURCEID-0008",
    departmentId: "DEPARTMENTID-0008",
    quantity: (i % 20) + 1,
    period: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0009",
    resourceType: `resourceType-$9`,
    resourceId: "RESOURCEID-0009",
    departmentId: "DEPARTMENTID-0009",
    quantity: (i % 20) + 1,
    period: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0010",
    resourceType: `resourceType-$10`,
    resourceId: "RESOURCEID-0010",
    departmentId: "DEPARTMENTID-0010",
    quantity: (i % 20) + 1,
    period: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0011",
    resourceType: `resourceType-$11`,
    resourceId: "RESOURCEID-0011",
    departmentId: "DEPARTMENTID-0011",
    quantity: (i % 20) + 1,
    period: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0012",
    resourceType: `resourceType-$12`,
    resourceId: "RESOURCEID-0012",
    departmentId: "DEPARTMENTID-0012",
    quantity: (i % 20) + 1,
    period: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0013",
    resourceType: `resourceType-$13`,
    resourceId: "RESOURCEID-0013",
    departmentId: "DEPARTMENTID-0013",
    quantity: (i % 20) + 1,
    period: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0014",
    resourceType: `resourceType-$14`,
    resourceId: "RESOURCEID-0014",
    departmentId: "DEPARTMENTID-0014",
    quantity: (i % 20) + 1,
    period: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0015",
    resourceType: `resourceType-$15`,
    resourceId: "RESOURCEID-0015",
    departmentId: "DEPARTMENTID-0015",
    quantity: (i % 20) + 1,
    period: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0016",
    resourceType: `resourceType-$16`,
    resourceId: "RESOURCEID-0016",
    departmentId: "DEPARTMENTID-0016",
    quantity: (i % 20) + 1,
    period: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0017",
    resourceType: `resourceType-$17`,
    resourceId: "RESOURCEID-0017",
    departmentId: "DEPARTMENTID-0017",
    quantity: (i % 20) + 1,
    period: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0018",
    resourceType: `resourceType-$18`,
    resourceId: "RESOURCEID-0018",
    departmentId: "DEPARTMENTID-0018",
    quantity: (i % 20) + 1,
    period: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0019",
    resourceType: `resourceType-$19`,
    resourceId: "RESOURCEID-0019",
    departmentId: "DEPARTMENTID-0019",
    quantity: (i % 20) + 1,
    period: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0020",
    resourceType: `resourceType-$20`,
    resourceId: "RESOURCEID-0020",
    departmentId: "DEPARTMENTID-0020",
    quantity: (i % 20) + 1,
    period: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0021",
    resourceType: `resourceType-$21`,
    resourceId: "RESOURCEID-0021",
    departmentId: "DEPARTMENTID-0021",
    quantity: (i % 20) + 1,
    period: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0022",
    resourceType: `resourceType-$22`,
    resourceId: "RESOURCEID-0022",
    departmentId: "DEPARTMENTID-0022",
    quantity: (i % 20) + 1,
    period: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0023",
    resourceType: `resourceType-$23`,
    resourceId: "RESOURCEID-0023",
    departmentId: "DEPARTMENTID-0023",
    quantity: (i % 20) + 1,
    period: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0024",
    resourceType: `resourceType-$24`,
    resourceId: "RESOURCEID-0024",
    departmentId: "DEPARTMENTID-0024",
    quantity: (i % 20) + 1,
    period: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0025",
    resourceType: `resourceType-$25`,
    resourceId: "RESOURCEID-0025",
    departmentId: "DEPARTMENTID-0025",
    quantity: (i % 20) + 1,
    period: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0026",
    resourceType: `resourceType-$26`,
    resourceId: "RESOURCEID-0026",
    departmentId: "DEPARTMENTID-0026",
    quantity: (i % 20) + 1,
    period: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0027",
    resourceType: `resourceType-$27`,
    resourceId: "RESOURCEID-0027",
    departmentId: "DEPARTMENTID-0027",
    quantity: (i % 20) + 1,
    period: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0028",
    resourceType: `resourceType-$28`,
    resourceId: "RESOURCEID-0028",
    departmentId: "DEPARTMENTID-0028",
    quantity: (i % 20) + 1,
    period: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0029",
    resourceType: `resourceType-$29`,
    resourceId: "RESOURCEID-0029",
    departmentId: "DEPARTMENTID-0029",
    quantity: (i % 20) + 1,
    period: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0030",
    resourceType: `resourceType-$30`,
    resourceId: "RESOURCEID-0030",
    departmentId: "DEPARTMENTID-0030",
    quantity: (i % 20) + 1,
    period: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0031",
    resourceType: `resourceType-$31`,
    resourceId: "RESOURCEID-0031",
    departmentId: "DEPARTMENTID-0031",
    quantity: (i % 20) + 1,
    period: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0032",
    resourceType: `resourceType-$32`,
    resourceId: "RESOURCEID-0032",
    departmentId: "DEPARTMENTID-0032",
    quantity: (i % 20) + 1,
    period: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0033",
    resourceType: `resourceType-$33`,
    resourceId: "RESOURCEID-0033",
    departmentId: "DEPARTMENTID-0033",
    quantity: (i % 20) + 1,
    period: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0034",
    resourceType: `resourceType-$34`,
    resourceId: "RESOURCEID-0034",
    departmentId: "DEPARTMENTID-0034",
    quantity: (i % 20) + 1,
    period: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0035",
    resourceType: `resourceType-$35`,
    resourceId: "RESOURCEID-0035",
    departmentId: "DEPARTMENTID-0035",
    quantity: (i % 20) + 1,
    period: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0036",
    resourceType: `resourceType-$36`,
    resourceId: "RESOURCEID-0036",
    departmentId: "DEPARTMENTID-0036",
    quantity: (i % 20) + 1,
    period: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0037",
    resourceType: `resourceType-$37`,
    resourceId: "RESOURCEID-0037",
    departmentId: "DEPARTMENTID-0037",
    quantity: (i % 20) + 1,
    period: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0038",
    resourceType: `resourceType-$38`,
    resourceId: "RESOURCEID-0038",
    departmentId: "DEPARTMENTID-0038",
    quantity: (i % 20) + 1,
    period: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0039",
    resourceType: `resourceType-$39`,
    resourceId: "RESOURCEID-0039",
    departmentId: "DEPARTMENTID-0039",
    quantity: (i % 20) + 1,
    period: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0040",
    resourceType: `resourceType-$40`,
    resourceId: "RESOURCEID-0040",
    departmentId: "DEPARTMENTID-0040",
    quantity: (i % 20) + 1,
    period: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0041",
    resourceType: `resourceType-$41`,
    resourceId: "RESOURCEID-0041",
    departmentId: "DEPARTMENTID-0041",
    quantity: (i % 20) + 1,
    period: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0042",
    resourceType: `resourceType-$42`,
    resourceId: "RESOURCEID-0042",
    departmentId: "DEPARTMENTID-0042",
    quantity: (i % 20) + 1,
    period: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0043",
    resourceType: `resourceType-$43`,
    resourceId: "RESOURCEID-0043",
    departmentId: "DEPARTMENTID-0043",
    quantity: (i % 20) + 1,
    period: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0044",
    resourceType: `resourceType-$44`,
    resourceId: "RESOURCEID-0044",
    departmentId: "DEPARTMENTID-0044",
    quantity: (i % 20) + 1,
    period: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0045",
    resourceType: `resourceType-$45`,
    resourceId: "RESOURCEID-0045",
    departmentId: "DEPARTMENTID-0045",
    quantity: (i % 20) + 1,
    period: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0046",
    resourceType: `resourceType-$46`,
    resourceId: "RESOURCEID-0046",
    departmentId: "DEPARTMENTID-0046",
    quantity: (i % 20) + 1,
    period: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0047",
    resourceType: `resourceType-$47`,
    resourceId: "RESOURCEID-0047",
    departmentId: "DEPARTMENTID-0047",
    quantity: (i % 20) + 1,
    period: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0048",
    resourceType: `resourceType-$48`,
    resourceId: "RESOURCEID-0048",
    departmentId: "DEPARTMENTID-0048",
    quantity: (i % 20) + 1,
    period: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0049",
    resourceType: `resourceType-$49`,
    resourceId: "RESOURCEID-0049",
    departmentId: "DEPARTMENTID-0049",
    quantity: (i % 20) + 1,
    period: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0050",
    resourceType: `resourceType-$50`,
    resourceId: "RESOURCEID-0050",
    departmentId: "DEPARTMENTID-0050",
    quantity: (i % 20) + 1,
    period: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0051",
    resourceType: `resourceType-$51`,
    resourceId: "RESOURCEID-0051",
    departmentId: "DEPARTMENTID-0051",
    quantity: (i % 20) + 1,
    period: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0052",
    resourceType: `resourceType-$52`,
    resourceId: "RESOURCEID-0052",
    departmentId: "DEPARTMENTID-0052",
    quantity: (i % 20) + 1,
    period: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0053",
    resourceType: `resourceType-$53`,
    resourceId: "RESOURCEID-0053",
    departmentId: "DEPARTMENTID-0053",
    quantity: (i % 20) + 1,
    period: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0054",
    resourceType: `resourceType-$54`,
    resourceId: "RESOURCEID-0054",
    departmentId: "DEPARTMENTID-0054",
    quantity: (i % 20) + 1,
    period: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0055",
    resourceType: `resourceType-$55`,
    resourceId: "RESOURCEID-0055",
    departmentId: "DEPARTMENTID-0055",
    quantity: (i % 20) + 1,
    period: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0056",
    resourceType: `resourceType-$56`,
    resourceId: "RESOURCEID-0056",
    departmentId: "DEPARTMENTID-0056",
    quantity: (i % 20) + 1,
    period: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0057",
    resourceType: `resourceType-$57`,
    resourceId: "RESOURCEID-0057",
    departmentId: "DEPARTMENTID-0057",
    quantity: (i % 20) + 1,
    period: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0058",
    resourceType: `resourceType-$58`,
    resourceId: "RESOURCEID-0058",
    departmentId: "DEPARTMENTID-0058",
    quantity: (i % 20) + 1,
    period: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0059",
    resourceType: `resourceType-$59`,
    resourceId: "RESOURCEID-0059",
    departmentId: "DEPARTMENTID-0059",
    quantity: (i % 20) + 1,
    period: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    allocationId: "ALLOCATIONID-0060",
    resourceType: `resourceType-$60`,
    resourceId: "RESOURCEID-0060",
    departmentId: "DEPARTMENTID-0060",
    quantity: (i % 20) + 1,
    period: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findResourceAllocationsById(records, id) {
  return records.find(record => record.allocationId === id) ?? null;
}
export function filterResourceAllocations(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchResourceAllocations(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortResourceAllocations(records, field = "allocationId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateResourceAllocations(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeResourceAllocations(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateResourceAllocations(records, id, patch = {}) {
  return records.map(record => record.allocationId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeResourceAllocations(records, id) {
  return records.filter(record => record.allocationId !== id);
}
export function upsertResourceAllocations(records, record) {
  const existing = findResourceAllocationsById(records, record.allocationId);
  return existing ? updateResourceAllocations(records, record.allocationId, record) : [...records, normalizeResourceAllocations(record)];
}
export function groupResourceAllocationsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countResourceAllocationsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupResourceAllocationsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapResourceAllocationsToOptions(records, labelField = "resourceType") {
  return records.map(record => ({ value: record.allocationId, label: String(record[labelField] ?? record.allocationId) }));
}
export function mergeResourceAllocationsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.allocationId === record.allocationId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditResourceAllocationsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateResourceAllocationsCompleteness(record = {}) {
  const required = ["allocationId", "resourceType", "resourceId", "departmentId", "quantity"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1ResourceAllocations(record = {}) {
  const score = [record.resourceType, record.resourceId].filter(Boolean).length;
  return { rule: "resource_allocations-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2ResourceAllocations(record = {}) {
  const score = [record.resourceId, record.departmentId].filter(Boolean).length;
  return { rule: "resource_allocations-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3ResourceAllocations(record = {}) {
  const score = [record.departmentId, record.quantity].filter(Boolean).length;
  return { rule: "resource_allocations-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4ResourceAllocations(record = {}) {
  const score = [record.quantity, record.period].filter(Boolean).length;
  return { rule: "resource_allocations-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5ResourceAllocations(record = {}) {
  const score = [record.period, record.status].filter(Boolean).length;
  return { rule: "resource_allocations-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6ResourceAllocations(record = {}) {
  const score = [record.status, record.allocationId].filter(Boolean).length;
  return { rule: "resource_allocations-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7ResourceAllocations(record = {}) {
  const score = [record.allocationId, record.resourceType].filter(Boolean).length;
  return { rule: "resource_allocations-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8ResourceAllocations(record = {}) {
  const score = [record.resourceType, record.resourceId].filter(Boolean).length;
  return { rule: "resource_allocations-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9ResourceAllocations(record = {}) {
  const score = [record.resourceId, record.departmentId].filter(Boolean).length;
  return { rule: "resource_allocations-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10ResourceAllocations(record = {}) {
  const score = [record.departmentId, record.quantity].filter(Boolean).length;
  return { rule: "resource_allocations-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11ResourceAllocations(record = {}) {
  const score = [record.quantity, record.period].filter(Boolean).length;
  return { rule: "resource_allocations-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12ResourceAllocations(record = {}) {
  const score = [record.period, record.status].filter(Boolean).length;
  return { rule: "resource_allocations-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
