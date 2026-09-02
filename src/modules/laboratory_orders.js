/** LaboratoryOrders domain service for VitaCare healthcare operations. */
export const LaboratoryOrdersFields = ["orderId", "patientId", "providerId", "testName", "priority", "orderedAt", "status"];
export const LaboratoryOrdersStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createLaboratoryOrders(input = {}) {
  const now = new Date().toISOString();
  return {
    orderId: input.orderId ?? null,
    patientId: input.patientId ?? null,
    providerId: input.providerId ?? null,
    testName: input.testName ?? null,
    priority: input.priority ?? null,
    orderedAt: input.orderedAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeLaboratoryOrders(record = {}) {
  const normalized = createLaboratoryOrders(record);
  if (typeof normalized.orderId === "string") normalized.orderId = normalized.orderId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.providerId === "string") normalized.providerId = normalized.providerId.trim();
  if (typeof normalized.testName === "string") normalized.testName = normalized.testName.trim();
  if (typeof normalized.priority === "string") normalized.priority = normalized.priority.trim();
  if (typeof normalized.orderedAt === "string") normalized.orderedAt = normalized.orderedAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateLaboratoryOrders(record = {}) {
  const errors = {};
  if (record.orderId === null || record.orderId === undefined || record.orderId === "") errors.orderId = "orderId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.providerId === null || record.providerId === undefined || record.providerId === "") errors.providerId = "providerId is required";
  if (record.testName === null || record.testName === undefined || record.testName === "") errors.testName = "testName is required";
  if (record.priority === null || record.priority === undefined || record.priority === "") errors.priority = "priority is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleLaboratoryOrdersRecords = [
  {
    orderId: "ORDERID-0001",
    patientId: "PATIENTID-0001",
    providerId: "PROVIDERID-0001",
    testName: `testName-$1`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0002",
    patientId: "PATIENTID-0002",
    providerId: "PROVIDERID-0002",
    testName: `testName-$2`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0003",
    patientId: "PATIENTID-0003",
    providerId: "PROVIDERID-0003",
    testName: `testName-$3`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0004",
    patientId: "PATIENTID-0004",
    providerId: "PROVIDERID-0004",
    testName: `testName-$4`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0005",
    patientId: "PATIENTID-0005",
    providerId: "PROVIDERID-0005",
    testName: `testName-$5`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0006",
    patientId: "PATIENTID-0006",
    providerId: "PROVIDERID-0006",
    testName: `testName-$6`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0007",
    patientId: "PATIENTID-0007",
    providerId: "PROVIDERID-0007",
    testName: `testName-$7`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0008",
    patientId: "PATIENTID-0008",
    providerId: "PROVIDERID-0008",
    testName: `testName-$8`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0009",
    patientId: "PATIENTID-0009",
    providerId: "PROVIDERID-0009",
    testName: `testName-$9`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0010",
    patientId: "PATIENTID-0010",
    providerId: "PROVIDERID-0010",
    testName: `testName-$10`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0011",
    patientId: "PATIENTID-0011",
    providerId: "PROVIDERID-0011",
    testName: `testName-$11`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0012",
    patientId: "PATIENTID-0012",
    providerId: "PROVIDERID-0012",
    testName: `testName-$12`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0013",
    patientId: "PATIENTID-0013",
    providerId: "PROVIDERID-0013",
    testName: `testName-$13`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0014",
    patientId: "PATIENTID-0014",
    providerId: "PROVIDERID-0014",
    testName: `testName-$14`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0015",
    patientId: "PATIENTID-0015",
    providerId: "PROVIDERID-0015",
    testName: `testName-$15`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0016",
    patientId: "PATIENTID-0016",
    providerId: "PROVIDERID-0016",
    testName: `testName-$16`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0017",
    patientId: "PATIENTID-0017",
    providerId: "PROVIDERID-0017",
    testName: `testName-$17`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0018",
    patientId: "PATIENTID-0018",
    providerId: "PROVIDERID-0018",
    testName: `testName-$18`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0019",
    patientId: "PATIENTID-0019",
    providerId: "PROVIDERID-0019",
    testName: `testName-$19`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0020",
    patientId: "PATIENTID-0020",
    providerId: "PROVIDERID-0020",
    testName: `testName-$20`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0021",
    patientId: "PATIENTID-0021",
    providerId: "PROVIDERID-0021",
    testName: `testName-$21`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0022",
    patientId: "PATIENTID-0022",
    providerId: "PROVIDERID-0022",
    testName: `testName-$22`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0023",
    patientId: "PATIENTID-0023",
    providerId: "PROVIDERID-0023",
    testName: `testName-$23`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0024",
    patientId: "PATIENTID-0024",
    providerId: "PROVIDERID-0024",
    testName: `testName-$24`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0025",
    patientId: "PATIENTID-0025",
    providerId: "PROVIDERID-0025",
    testName: `testName-$25`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0026",
    patientId: "PATIENTID-0026",
    providerId: "PROVIDERID-0026",
    testName: `testName-$26`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0027",
    patientId: "PATIENTID-0027",
    providerId: "PROVIDERID-0027",
    testName: `testName-$27`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0028",
    patientId: "PATIENTID-0028",
    providerId: "PROVIDERID-0028",
    testName: `testName-$28`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0029",
    patientId: "PATIENTID-0029",
    providerId: "PROVIDERID-0029",
    testName: `testName-$29`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0030",
    patientId: "PATIENTID-0030",
    providerId: "PROVIDERID-0030",
    testName: `testName-$30`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0031",
    patientId: "PATIENTID-0031",
    providerId: "PROVIDERID-0031",
    testName: `testName-$31`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0032",
    patientId: "PATIENTID-0032",
    providerId: "PROVIDERID-0032",
    testName: `testName-$32`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0033",
    patientId: "PATIENTID-0033",
    providerId: "PROVIDERID-0033",
    testName: `testName-$33`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0034",
    patientId: "PATIENTID-0034",
    providerId: "PROVIDERID-0034",
    testName: `testName-$34`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0035",
    patientId: "PATIENTID-0035",
    providerId: "PROVIDERID-0035",
    testName: `testName-$35`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0036",
    patientId: "PATIENTID-0036",
    providerId: "PROVIDERID-0036",
    testName: `testName-$36`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0037",
    patientId: "PATIENTID-0037",
    providerId: "PROVIDERID-0037",
    testName: `testName-$37`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0038",
    patientId: "PATIENTID-0038",
    providerId: "PROVIDERID-0038",
    testName: `testName-$38`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0039",
    patientId: "PATIENTID-0039",
    providerId: "PROVIDERID-0039",
    testName: `testName-$39`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0040",
    patientId: "PATIENTID-0040",
    providerId: "PROVIDERID-0040",
    testName: `testName-$40`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0041",
    patientId: "PATIENTID-0041",
    providerId: "PROVIDERID-0041",
    testName: `testName-$41`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0042",
    patientId: "PATIENTID-0042",
    providerId: "PROVIDERID-0042",
    testName: `testName-$42`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0043",
    patientId: "PATIENTID-0043",
    providerId: "PROVIDERID-0043",
    testName: `testName-$43`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0044",
    patientId: "PATIENTID-0044",
    providerId: "PROVIDERID-0044",
    testName: `testName-$44`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0045",
    patientId: "PATIENTID-0045",
    providerId: "PROVIDERID-0045",
    testName: `testName-$45`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0046",
    patientId: "PATIENTID-0046",
    providerId: "PROVIDERID-0046",
    testName: `testName-$46`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0047",
    patientId: "PATIENTID-0047",
    providerId: "PROVIDERID-0047",
    testName: `testName-$47`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0048",
    patientId: "PATIENTID-0048",
    providerId: "PROVIDERID-0048",
    testName: `testName-$48`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0049",
    patientId: "PATIENTID-0049",
    providerId: "PROVIDERID-0049",
    testName: `testName-$49`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0050",
    patientId: "PATIENTID-0050",
    providerId: "PROVIDERID-0050",
    testName: `testName-$50`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0051",
    patientId: "PATIENTID-0051",
    providerId: "PROVIDERID-0051",
    testName: `testName-$51`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0052",
    patientId: "PATIENTID-0052",
    providerId: "PROVIDERID-0052",
    testName: `testName-$52`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0053",
    patientId: "PATIENTID-0053",
    providerId: "PROVIDERID-0053",
    testName: `testName-$53`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0054",
    patientId: "PATIENTID-0054",
    providerId: "PROVIDERID-0054",
    testName: `testName-$54`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0055",
    patientId: "PATIENTID-0055",
    providerId: "PROVIDERID-0055",
    testName: `testName-$55`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0056",
    patientId: "PATIENTID-0056",
    providerId: "PROVIDERID-0056",
    testName: `testName-$56`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0057",
    patientId: "PATIENTID-0057",
    providerId: "PROVIDERID-0057",
    testName: `testName-$57`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0058",
    patientId: "PATIENTID-0058",
    providerId: "PROVIDERID-0058",
    testName: `testName-$58`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0059",
    patientId: "PATIENTID-0059",
    providerId: "PROVIDERID-0059",
    testName: `testName-$59`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0060",
    patientId: "PATIENTID-0060",
    providerId: "PROVIDERID-0060",
    testName: `testName-$60`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    orderedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findLaboratoryOrdersById(records, id) {
  return records.find(record => record.orderId === id) ?? null;
}
export function filterLaboratoryOrders(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchLaboratoryOrders(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortLaboratoryOrders(records, field = "orderId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateLaboratoryOrders(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeLaboratoryOrders(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateLaboratoryOrders(records, id, patch = {}) {
  return records.map(record => record.orderId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeLaboratoryOrders(records, id) {
  return records.filter(record => record.orderId !== id);
}
export function upsertLaboratoryOrders(records, record) {
  const existing = findLaboratoryOrdersById(records, record.orderId);
  return existing ? updateLaboratoryOrders(records, record.orderId, record) : [...records, normalizeLaboratoryOrders(record)];
}
export function groupLaboratoryOrdersBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countLaboratoryOrdersBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupLaboratoryOrdersBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapLaboratoryOrdersToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.orderId, label: String(record[labelField] ?? record.orderId) }));
}
export function mergeLaboratoryOrdersLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.orderId === record.orderId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditLaboratoryOrdersChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateLaboratoryOrdersCompleteness(record = {}) {
  const required = ["orderId", "patientId", "providerId", "testName", "priority"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1LaboratoryOrders(record = {}) {
  const score = [record.patientId, record.providerId].filter(Boolean).length;
  return { rule: "laboratory_orders-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2LaboratoryOrders(record = {}) {
  const score = [record.providerId, record.testName].filter(Boolean).length;
  return { rule: "laboratory_orders-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3LaboratoryOrders(record = {}) {
  const score = [record.testName, record.priority].filter(Boolean).length;
  return { rule: "laboratory_orders-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4LaboratoryOrders(record = {}) {
  const score = [record.priority, record.orderedAt].filter(Boolean).length;
  return { rule: "laboratory_orders-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5LaboratoryOrders(record = {}) {
  const score = [record.orderedAt, record.status].filter(Boolean).length;
  return { rule: "laboratory_orders-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6LaboratoryOrders(record = {}) {
  const score = [record.status, record.orderId].filter(Boolean).length;
  return { rule: "laboratory_orders-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7LaboratoryOrders(record = {}) {
  const score = [record.orderId, record.patientId].filter(Boolean).length;
  return { rule: "laboratory_orders-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8LaboratoryOrders(record = {}) {
  const score = [record.patientId, record.providerId].filter(Boolean).length;
  return { rule: "laboratory_orders-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9LaboratoryOrders(record = {}) {
  const score = [record.providerId, record.testName].filter(Boolean).length;
  return { rule: "laboratory_orders-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10LaboratoryOrders(record = {}) {
  const score = [record.testName, record.priority].filter(Boolean).length;
  return { rule: "laboratory_orders-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11LaboratoryOrders(record = {}) {
  const score = [record.priority, record.orderedAt].filter(Boolean).length;
  return { rule: "laboratory_orders-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12LaboratoryOrders(record = {}) {
  const score = [record.orderedAt, record.status].filter(Boolean).length;
  return { rule: "laboratory_orders-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
