/** QueueManagement domain service for VitaCare healthcare operations. */
export const QueueManagementFields = ["queueId", "service", "patientId", "priority", "enteredAt", "estimatedWait", "status"];
export const QueueManagementStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createQueueManagement(input = {}) {
  const now = new Date().toISOString();
  return {
    queueId: input.queueId ?? null,
    service: input.service ?? null,
    patientId: input.patientId ?? null,
    priority: input.priority ?? null,
    enteredAt: input.enteredAt ?? null,
    estimatedWait: input.estimatedWait ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeQueueManagement(record = {}) {
  const normalized = createQueueManagement(record);
  if (typeof normalized.queueId === "string") normalized.queueId = normalized.queueId.trim();
  if (typeof normalized.service === "string") normalized.service = normalized.service.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.priority === "string") normalized.priority = normalized.priority.trim();
  if (typeof normalized.enteredAt === "string") normalized.enteredAt = normalized.enteredAt.trim();
  if (typeof normalized.estimatedWait === "string") normalized.estimatedWait = normalized.estimatedWait.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateQueueManagement(record = {}) {
  const errors = {};
  if (record.queueId === null || record.queueId === undefined || record.queueId === "") errors.queueId = "queueId is required";
  if (record.service === null || record.service === undefined || record.service === "") errors.service = "service is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.priority === null || record.priority === undefined || record.priority === "") errors.priority = "priority is required";
  if (record.enteredAt === null || record.enteredAt === undefined || record.enteredAt === "") errors.enteredAt = "enteredAt is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleQueueManagementRecords = [
  {
    queueId: "QUEUEID-0001",
    service: `service $1`,
    patientId: "PATIENTID-0001",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-02",
    estimatedWait: `estimatedWait-$1`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0002",
    service: `service $2`,
    patientId: "PATIENTID-0002",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-03",
    estimatedWait: `estimatedWait-$2`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0003",
    service: `service $3`,
    patientId: "PATIENTID-0003",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-04",
    estimatedWait: `estimatedWait-$3`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0004",
    service: `service $4`,
    patientId: "PATIENTID-0004",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-05",
    estimatedWait: `estimatedWait-$4`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0005",
    service: `service $5`,
    patientId: "PATIENTID-0005",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-06",
    estimatedWait: `estimatedWait-$5`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0006",
    service: `service $6`,
    patientId: "PATIENTID-0006",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-07",
    estimatedWait: `estimatedWait-$6`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0007",
    service: `service $7`,
    patientId: "PATIENTID-0007",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-08",
    estimatedWait: `estimatedWait-$7`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0008",
    service: `service $8`,
    patientId: "PATIENTID-0008",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-09",
    estimatedWait: `estimatedWait-$8`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0009",
    service: `service $9`,
    patientId: "PATIENTID-0009",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-10",
    estimatedWait: `estimatedWait-$9`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0010",
    service: `service $10`,
    patientId: "PATIENTID-0010",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-11",
    estimatedWait: `estimatedWait-$10`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0011",
    service: `service $11`,
    patientId: "PATIENTID-0011",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-12",
    estimatedWait: `estimatedWait-$11`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0012",
    service: `service $12`,
    patientId: "PATIENTID-0012",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-13",
    estimatedWait: `estimatedWait-$12`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0013",
    service: `service $13`,
    patientId: "PATIENTID-0013",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-14",
    estimatedWait: `estimatedWait-$13`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0014",
    service: `service $14`,
    patientId: "PATIENTID-0014",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-15",
    estimatedWait: `estimatedWait-$14`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0015",
    service: `service $15`,
    patientId: "PATIENTID-0015",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-16",
    estimatedWait: `estimatedWait-$15`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0016",
    service: `service $16`,
    patientId: "PATIENTID-0016",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-17",
    estimatedWait: `estimatedWait-$16`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0017",
    service: `service $17`,
    patientId: "PATIENTID-0017",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-18",
    estimatedWait: `estimatedWait-$17`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0018",
    service: `service $18`,
    patientId: "PATIENTID-0018",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-19",
    estimatedWait: `estimatedWait-$18`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0019",
    service: `service $19`,
    patientId: "PATIENTID-0019",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-20",
    estimatedWait: `estimatedWait-$19`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0020",
    service: `service $20`,
    patientId: "PATIENTID-0020",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-21",
    estimatedWait: `estimatedWait-$20`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0021",
    service: `service $21`,
    patientId: "PATIENTID-0021",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-22",
    estimatedWait: `estimatedWait-$21`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0022",
    service: `service $22`,
    patientId: "PATIENTID-0022",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-23",
    estimatedWait: `estimatedWait-$22`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0023",
    service: `service $23`,
    patientId: "PATIENTID-0023",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-24",
    estimatedWait: `estimatedWait-$23`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0024",
    service: `service $24`,
    patientId: "PATIENTID-0024",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-25",
    estimatedWait: `estimatedWait-$24`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0025",
    service: `service $25`,
    patientId: "PATIENTID-0025",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-26",
    estimatedWait: `estimatedWait-$25`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0026",
    service: `service $26`,
    patientId: "PATIENTID-0026",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-27",
    estimatedWait: `estimatedWait-$26`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0027",
    service: `service $27`,
    patientId: "PATIENTID-0027",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-28",
    estimatedWait: `estimatedWait-$27`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0028",
    service: `service $28`,
    patientId: "PATIENTID-0028",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-01",
    estimatedWait: `estimatedWait-$28`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0029",
    service: `service $29`,
    patientId: "PATIENTID-0029",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-02",
    estimatedWait: `estimatedWait-$29`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0030",
    service: `service $30`,
    patientId: "PATIENTID-0030",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-03",
    estimatedWait: `estimatedWait-$30`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0031",
    service: `service $31`,
    patientId: "PATIENTID-0031",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-04",
    estimatedWait: `estimatedWait-$31`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0032",
    service: `service $32`,
    patientId: "PATIENTID-0032",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-05",
    estimatedWait: `estimatedWait-$32`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0033",
    service: `service $33`,
    patientId: "PATIENTID-0033",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-06",
    estimatedWait: `estimatedWait-$33`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0034",
    service: `service $34`,
    patientId: "PATIENTID-0034",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-07",
    estimatedWait: `estimatedWait-$34`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0035",
    service: `service $35`,
    patientId: "PATIENTID-0035",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-08",
    estimatedWait: `estimatedWait-$35`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0036",
    service: `service $36`,
    patientId: "PATIENTID-0036",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-09",
    estimatedWait: `estimatedWait-$36`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0037",
    service: `service $37`,
    patientId: "PATIENTID-0037",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-10",
    estimatedWait: `estimatedWait-$37`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0038",
    service: `service $38`,
    patientId: "PATIENTID-0038",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-11",
    estimatedWait: `estimatedWait-$38`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0039",
    service: `service $39`,
    patientId: "PATIENTID-0039",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-12",
    estimatedWait: `estimatedWait-$39`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0040",
    service: `service $40`,
    patientId: "PATIENTID-0040",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-13",
    estimatedWait: `estimatedWait-$40`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0041",
    service: `service $41`,
    patientId: "PATIENTID-0041",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-14",
    estimatedWait: `estimatedWait-$41`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0042",
    service: `service $42`,
    patientId: "PATIENTID-0042",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-15",
    estimatedWait: `estimatedWait-$42`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0043",
    service: `service $43`,
    patientId: "PATIENTID-0043",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-16",
    estimatedWait: `estimatedWait-$43`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0044",
    service: `service $44`,
    patientId: "PATIENTID-0044",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-17",
    estimatedWait: `estimatedWait-$44`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0045",
    service: `service $45`,
    patientId: "PATIENTID-0045",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-18",
    estimatedWait: `estimatedWait-$45`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0046",
    service: `service $46`,
    patientId: "PATIENTID-0046",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-19",
    estimatedWait: `estimatedWait-$46`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0047",
    service: `service $47`,
    patientId: "PATIENTID-0047",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-20",
    estimatedWait: `estimatedWait-$47`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0048",
    service: `service $48`,
    patientId: "PATIENTID-0048",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-21",
    estimatedWait: `estimatedWait-$48`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0049",
    service: `service $49`,
    patientId: "PATIENTID-0049",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-22",
    estimatedWait: `estimatedWait-$49`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0050",
    service: `service $50`,
    patientId: "PATIENTID-0050",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-23",
    estimatedWait: `estimatedWait-$50`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0051",
    service: `service $51`,
    patientId: "PATIENTID-0051",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-24",
    estimatedWait: `estimatedWait-$51`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0052",
    service: `service $52`,
    patientId: "PATIENTID-0052",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-25",
    estimatedWait: `estimatedWait-$52`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0053",
    service: `service $53`,
    patientId: "PATIENTID-0053",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-26",
    estimatedWait: `estimatedWait-$53`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0054",
    service: `service $54`,
    patientId: "PATIENTID-0054",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-27",
    estimatedWait: `estimatedWait-$54`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0055",
    service: `service $55`,
    patientId: "PATIENTID-0055",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-28",
    estimatedWait: `estimatedWait-$55`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0056",
    service: `service $56`,
    patientId: "PATIENTID-0056",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-01",
    estimatedWait: `estimatedWait-$56`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0057",
    service: `service $57`,
    patientId: "PATIENTID-0057",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-02",
    estimatedWait: `estimatedWait-$57`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0058",
    service: `service $58`,
    patientId: "PATIENTID-0058",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-03",
    estimatedWait: `estimatedWait-$58`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0059",
    service: `service $59`,
    patientId: "PATIENTID-0059",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-04",
    estimatedWait: `estimatedWait-$59`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    queueId: "QUEUEID-0060",
    service: `service $60`,
    patientId: "PATIENTID-0060",
    priority: ["Low","Medium","High","Critical"][i % 4],
    enteredAt: "2026-09-05",
    estimatedWait: `estimatedWait-$60`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findQueueManagementById(records, id) {
  return records.find(record => record.queueId === id) ?? null;
}
export function filterQueueManagement(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchQueueManagement(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortQueueManagement(records, field = "queueId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateQueueManagement(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeQueueManagement(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateQueueManagement(records, id, patch = {}) {
  return records.map(record => record.queueId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeQueueManagement(records, id) {
  return records.filter(record => record.queueId !== id);
}
export function upsertQueueManagement(records, record) {
  const existing = findQueueManagementById(records, record.queueId);
  return existing ? updateQueueManagement(records, record.queueId, record) : [...records, normalizeQueueManagement(record)];
}
export function groupQueueManagementBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countQueueManagementBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupQueueManagementBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapQueueManagementToOptions(records, labelField = "service") {
  return records.map(record => ({ value: record.queueId, label: String(record[labelField] ?? record.queueId) }));
}
export function mergeQueueManagementLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.queueId === record.queueId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditQueueManagementChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateQueueManagementCompleteness(record = {}) {
  const required = ["queueId", "service", "patientId", "priority", "enteredAt"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1QueueManagement(record = {}) {
  const score = [record.service, record.patientId].filter(Boolean).length;
  return { rule: "queue_management-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2QueueManagement(record = {}) {
  const score = [record.patientId, record.priority].filter(Boolean).length;
  return { rule: "queue_management-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3QueueManagement(record = {}) {
  const score = [record.priority, record.enteredAt].filter(Boolean).length;
  return { rule: "queue_management-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4QueueManagement(record = {}) {
  const score = [record.enteredAt, record.estimatedWait].filter(Boolean).length;
  return { rule: "queue_management-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5QueueManagement(record = {}) {
  const score = [record.estimatedWait, record.status].filter(Boolean).length;
  return { rule: "queue_management-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6QueueManagement(record = {}) {
  const score = [record.status, record.queueId].filter(Boolean).length;
  return { rule: "queue_management-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7QueueManagement(record = {}) {
  const score = [record.queueId, record.service].filter(Boolean).length;
  return { rule: "queue_management-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8QueueManagement(record = {}) {
  const score = [record.service, record.patientId].filter(Boolean).length;
  return { rule: "queue_management-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9QueueManagement(record = {}) {
  const score = [record.patientId, record.priority].filter(Boolean).length;
  return { rule: "queue_management-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10QueueManagement(record = {}) {
  const score = [record.priority, record.enteredAt].filter(Boolean).length;
  return { rule: "queue_management-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11QueueManagement(record = {}) {
  const score = [record.enteredAt, record.estimatedWait].filter(Boolean).length;
  return { rule: "queue_management-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12QueueManagement(record = {}) {
  const score = [record.estimatedWait, record.status].filter(Boolean).length;
  return { rule: "queue_management-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
