/** ConnectedDevices domain service for VitaCare healthcare operations. */
export const ConnectedDevicesFields = ["deviceId", "patientId", "type", "manufacturer", "serialNumber", "lastSeenAt", "status"];
export const ConnectedDevicesStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createConnectedDevices(input = {}) {
  const now = new Date().toISOString();
  return {
    deviceId: input.deviceId ?? null,
    patientId: input.patientId ?? null,
    type: input.type ?? null,
    manufacturer: input.manufacturer ?? null,
    serialNumber: input.serialNumber ?? null,
    lastSeenAt: input.lastSeenAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeConnectedDevices(record = {}) {
  const normalized = createConnectedDevices(record);
  if (typeof normalized.deviceId === "string") normalized.deviceId = normalized.deviceId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.type === "string") normalized.type = normalized.type.trim();
  if (typeof normalized.manufacturer === "string") normalized.manufacturer = normalized.manufacturer.trim();
  if (typeof normalized.serialNumber === "string") normalized.serialNumber = normalized.serialNumber.trim();
  if (typeof normalized.lastSeenAt === "string") normalized.lastSeenAt = normalized.lastSeenAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateConnectedDevices(record = {}) {
  const errors = {};
  if (record.deviceId === null || record.deviceId === undefined || record.deviceId === "") errors.deviceId = "deviceId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.type === null || record.type === undefined || record.type === "") errors.type = "type is required";
  if (record.manufacturer === null || record.manufacturer === undefined || record.manufacturer === "") errors.manufacturer = "manufacturer is required";
  if (record.serialNumber === null || record.serialNumber === undefined || record.serialNumber === "") errors.serialNumber = "serialNumber is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleConnectedDevicesRecords = [
  {
    deviceId: "DEVICEID-0001",
    patientId: "PATIENTID-0001",
    type: `type $1`,
    manufacturer: `manufacturer-$1`,
    serialNumber: `serialNumber-$1`,
    lastSeenAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0002",
    patientId: "PATIENTID-0002",
    type: `type $2`,
    manufacturer: `manufacturer-$2`,
    serialNumber: `serialNumber-$2`,
    lastSeenAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0003",
    patientId: "PATIENTID-0003",
    type: `type $3`,
    manufacturer: `manufacturer-$3`,
    serialNumber: `serialNumber-$3`,
    lastSeenAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0004",
    patientId: "PATIENTID-0004",
    type: `type $4`,
    manufacturer: `manufacturer-$4`,
    serialNumber: `serialNumber-$4`,
    lastSeenAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0005",
    patientId: "PATIENTID-0005",
    type: `type $5`,
    manufacturer: `manufacturer-$5`,
    serialNumber: `serialNumber-$5`,
    lastSeenAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0006",
    patientId: "PATIENTID-0006",
    type: `type $6`,
    manufacturer: `manufacturer-$6`,
    serialNumber: `serialNumber-$6`,
    lastSeenAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0007",
    patientId: "PATIENTID-0007",
    type: `type $7`,
    manufacturer: `manufacturer-$7`,
    serialNumber: `serialNumber-$7`,
    lastSeenAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0008",
    patientId: "PATIENTID-0008",
    type: `type $8`,
    manufacturer: `manufacturer-$8`,
    serialNumber: `serialNumber-$8`,
    lastSeenAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0009",
    patientId: "PATIENTID-0009",
    type: `type $9`,
    manufacturer: `manufacturer-$9`,
    serialNumber: `serialNumber-$9`,
    lastSeenAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0010",
    patientId: "PATIENTID-0010",
    type: `type $10`,
    manufacturer: `manufacturer-$10`,
    serialNumber: `serialNumber-$10`,
    lastSeenAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0011",
    patientId: "PATIENTID-0011",
    type: `type $11`,
    manufacturer: `manufacturer-$11`,
    serialNumber: `serialNumber-$11`,
    lastSeenAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0012",
    patientId: "PATIENTID-0012",
    type: `type $12`,
    manufacturer: `manufacturer-$12`,
    serialNumber: `serialNumber-$12`,
    lastSeenAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0013",
    patientId: "PATIENTID-0013",
    type: `type $13`,
    manufacturer: `manufacturer-$13`,
    serialNumber: `serialNumber-$13`,
    lastSeenAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0014",
    patientId: "PATIENTID-0014",
    type: `type $14`,
    manufacturer: `manufacturer-$14`,
    serialNumber: `serialNumber-$14`,
    lastSeenAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0015",
    patientId: "PATIENTID-0015",
    type: `type $15`,
    manufacturer: `manufacturer-$15`,
    serialNumber: `serialNumber-$15`,
    lastSeenAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0016",
    patientId: "PATIENTID-0016",
    type: `type $16`,
    manufacturer: `manufacturer-$16`,
    serialNumber: `serialNumber-$16`,
    lastSeenAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0017",
    patientId: "PATIENTID-0017",
    type: `type $17`,
    manufacturer: `manufacturer-$17`,
    serialNumber: `serialNumber-$17`,
    lastSeenAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0018",
    patientId: "PATIENTID-0018",
    type: `type $18`,
    manufacturer: `manufacturer-$18`,
    serialNumber: `serialNumber-$18`,
    lastSeenAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0019",
    patientId: "PATIENTID-0019",
    type: `type $19`,
    manufacturer: `manufacturer-$19`,
    serialNumber: `serialNumber-$19`,
    lastSeenAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0020",
    patientId: "PATIENTID-0020",
    type: `type $20`,
    manufacturer: `manufacturer-$20`,
    serialNumber: `serialNumber-$20`,
    lastSeenAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0021",
    patientId: "PATIENTID-0021",
    type: `type $21`,
    manufacturer: `manufacturer-$21`,
    serialNumber: `serialNumber-$21`,
    lastSeenAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0022",
    patientId: "PATIENTID-0022",
    type: `type $22`,
    manufacturer: `manufacturer-$22`,
    serialNumber: `serialNumber-$22`,
    lastSeenAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0023",
    patientId: "PATIENTID-0023",
    type: `type $23`,
    manufacturer: `manufacturer-$23`,
    serialNumber: `serialNumber-$23`,
    lastSeenAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0024",
    patientId: "PATIENTID-0024",
    type: `type $24`,
    manufacturer: `manufacturer-$24`,
    serialNumber: `serialNumber-$24`,
    lastSeenAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0025",
    patientId: "PATIENTID-0025",
    type: `type $25`,
    manufacturer: `manufacturer-$25`,
    serialNumber: `serialNumber-$25`,
    lastSeenAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0026",
    patientId: "PATIENTID-0026",
    type: `type $26`,
    manufacturer: `manufacturer-$26`,
    serialNumber: `serialNumber-$26`,
    lastSeenAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0027",
    patientId: "PATIENTID-0027",
    type: `type $27`,
    manufacturer: `manufacturer-$27`,
    serialNumber: `serialNumber-$27`,
    lastSeenAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0028",
    patientId: "PATIENTID-0028",
    type: `type $28`,
    manufacturer: `manufacturer-$28`,
    serialNumber: `serialNumber-$28`,
    lastSeenAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0029",
    patientId: "PATIENTID-0029",
    type: `type $29`,
    manufacturer: `manufacturer-$29`,
    serialNumber: `serialNumber-$29`,
    lastSeenAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0030",
    patientId: "PATIENTID-0030",
    type: `type $30`,
    manufacturer: `manufacturer-$30`,
    serialNumber: `serialNumber-$30`,
    lastSeenAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0031",
    patientId: "PATIENTID-0031",
    type: `type $31`,
    manufacturer: `manufacturer-$31`,
    serialNumber: `serialNumber-$31`,
    lastSeenAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0032",
    patientId: "PATIENTID-0032",
    type: `type $32`,
    manufacturer: `manufacturer-$32`,
    serialNumber: `serialNumber-$32`,
    lastSeenAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0033",
    patientId: "PATIENTID-0033",
    type: `type $33`,
    manufacturer: `manufacturer-$33`,
    serialNumber: `serialNumber-$33`,
    lastSeenAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0034",
    patientId: "PATIENTID-0034",
    type: `type $34`,
    manufacturer: `manufacturer-$34`,
    serialNumber: `serialNumber-$34`,
    lastSeenAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0035",
    patientId: "PATIENTID-0035",
    type: `type $35`,
    manufacturer: `manufacturer-$35`,
    serialNumber: `serialNumber-$35`,
    lastSeenAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0036",
    patientId: "PATIENTID-0036",
    type: `type $36`,
    manufacturer: `manufacturer-$36`,
    serialNumber: `serialNumber-$36`,
    lastSeenAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0037",
    patientId: "PATIENTID-0037",
    type: `type $37`,
    manufacturer: `manufacturer-$37`,
    serialNumber: `serialNumber-$37`,
    lastSeenAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0038",
    patientId: "PATIENTID-0038",
    type: `type $38`,
    manufacturer: `manufacturer-$38`,
    serialNumber: `serialNumber-$38`,
    lastSeenAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0039",
    patientId: "PATIENTID-0039",
    type: `type $39`,
    manufacturer: `manufacturer-$39`,
    serialNumber: `serialNumber-$39`,
    lastSeenAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0040",
    patientId: "PATIENTID-0040",
    type: `type $40`,
    manufacturer: `manufacturer-$40`,
    serialNumber: `serialNumber-$40`,
    lastSeenAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0041",
    patientId: "PATIENTID-0041",
    type: `type $41`,
    manufacturer: `manufacturer-$41`,
    serialNumber: `serialNumber-$41`,
    lastSeenAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0042",
    patientId: "PATIENTID-0042",
    type: `type $42`,
    manufacturer: `manufacturer-$42`,
    serialNumber: `serialNumber-$42`,
    lastSeenAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0043",
    patientId: "PATIENTID-0043",
    type: `type $43`,
    manufacturer: `manufacturer-$43`,
    serialNumber: `serialNumber-$43`,
    lastSeenAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0044",
    patientId: "PATIENTID-0044",
    type: `type $44`,
    manufacturer: `manufacturer-$44`,
    serialNumber: `serialNumber-$44`,
    lastSeenAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0045",
    patientId: "PATIENTID-0045",
    type: `type $45`,
    manufacturer: `manufacturer-$45`,
    serialNumber: `serialNumber-$45`,
    lastSeenAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0046",
    patientId: "PATIENTID-0046",
    type: `type $46`,
    manufacturer: `manufacturer-$46`,
    serialNumber: `serialNumber-$46`,
    lastSeenAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0047",
    patientId: "PATIENTID-0047",
    type: `type $47`,
    manufacturer: `manufacturer-$47`,
    serialNumber: `serialNumber-$47`,
    lastSeenAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0048",
    patientId: "PATIENTID-0048",
    type: `type $48`,
    manufacturer: `manufacturer-$48`,
    serialNumber: `serialNumber-$48`,
    lastSeenAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0049",
    patientId: "PATIENTID-0049",
    type: `type $49`,
    manufacturer: `manufacturer-$49`,
    serialNumber: `serialNumber-$49`,
    lastSeenAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0050",
    patientId: "PATIENTID-0050",
    type: `type $50`,
    manufacturer: `manufacturer-$50`,
    serialNumber: `serialNumber-$50`,
    lastSeenAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0051",
    patientId: "PATIENTID-0051",
    type: `type $51`,
    manufacturer: `manufacturer-$51`,
    serialNumber: `serialNumber-$51`,
    lastSeenAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0052",
    patientId: "PATIENTID-0052",
    type: `type $52`,
    manufacturer: `manufacturer-$52`,
    serialNumber: `serialNumber-$52`,
    lastSeenAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0053",
    patientId: "PATIENTID-0053",
    type: `type $53`,
    manufacturer: `manufacturer-$53`,
    serialNumber: `serialNumber-$53`,
    lastSeenAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0054",
    patientId: "PATIENTID-0054",
    type: `type $54`,
    manufacturer: `manufacturer-$54`,
    serialNumber: `serialNumber-$54`,
    lastSeenAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0055",
    patientId: "PATIENTID-0055",
    type: `type $55`,
    manufacturer: `manufacturer-$55`,
    serialNumber: `serialNumber-$55`,
    lastSeenAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0056",
    patientId: "PATIENTID-0056",
    type: `type $56`,
    manufacturer: `manufacturer-$56`,
    serialNumber: `serialNumber-$56`,
    lastSeenAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0057",
    patientId: "PATIENTID-0057",
    type: `type $57`,
    manufacturer: `manufacturer-$57`,
    serialNumber: `serialNumber-$57`,
    lastSeenAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0058",
    patientId: "PATIENTID-0058",
    type: `type $58`,
    manufacturer: `manufacturer-$58`,
    serialNumber: `serialNumber-$58`,
    lastSeenAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0059",
    patientId: "PATIENTID-0059",
    type: `type $59`,
    manufacturer: `manufacturer-$59`,
    serialNumber: `serialNumber-$59`,
    lastSeenAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    deviceId: "DEVICEID-0060",
    patientId: "PATIENTID-0060",
    type: `type $60`,
    manufacturer: `manufacturer-$60`,
    serialNumber: `serialNumber-$60`,
    lastSeenAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findConnectedDevicesById(records, id) {
  return records.find(record => record.deviceId === id) ?? null;
}
export function filterConnectedDevices(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchConnectedDevices(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortConnectedDevices(records, field = "deviceId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateConnectedDevices(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeConnectedDevices(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateConnectedDevices(records, id, patch = {}) {
  return records.map(record => record.deviceId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeConnectedDevices(records, id) {
  return records.filter(record => record.deviceId !== id);
}
export function upsertConnectedDevices(records, record) {
  const existing = findConnectedDevicesById(records, record.deviceId);
  return existing ? updateConnectedDevices(records, record.deviceId, record) : [...records, normalizeConnectedDevices(record)];
}
export function groupConnectedDevicesBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countConnectedDevicesBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupConnectedDevicesBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapConnectedDevicesToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.deviceId, label: String(record[labelField] ?? record.deviceId) }));
}
export function mergeConnectedDevicesLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.deviceId === record.deviceId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditConnectedDevicesChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateConnectedDevicesCompleteness(record = {}) {
  const required = ["deviceId", "patientId", "type", "manufacturer", "serialNumber"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1ConnectedDevices(record = {}) {
  const score = [record.patientId, record.type].filter(Boolean).length;
  return { rule: "connected_devices-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2ConnectedDevices(record = {}) {
  const score = [record.type, record.manufacturer].filter(Boolean).length;
  return { rule: "connected_devices-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3ConnectedDevices(record = {}) {
  const score = [record.manufacturer, record.serialNumber].filter(Boolean).length;
  return { rule: "connected_devices-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4ConnectedDevices(record = {}) {
  const score = [record.serialNumber, record.lastSeenAt].filter(Boolean).length;
  return { rule: "connected_devices-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5ConnectedDevices(record = {}) {
  const score = [record.lastSeenAt, record.status].filter(Boolean).length;
  return { rule: "connected_devices-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6ConnectedDevices(record = {}) {
  const score = [record.status, record.deviceId].filter(Boolean).length;
  return { rule: "connected_devices-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7ConnectedDevices(record = {}) {
  const score = [record.deviceId, record.patientId].filter(Boolean).length;
  return { rule: "connected_devices-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8ConnectedDevices(record = {}) {
  const score = [record.patientId, record.type].filter(Boolean).length;
  return { rule: "connected_devices-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9ConnectedDevices(record = {}) {
  const score = [record.type, record.manufacturer].filter(Boolean).length;
  return { rule: "connected_devices-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10ConnectedDevices(record = {}) {
  const score = [record.manufacturer, record.serialNumber].filter(Boolean).length;
  return { rule: "connected_devices-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11ConnectedDevices(record = {}) {
  const score = [record.serialNumber, record.lastSeenAt].filter(Boolean).length;
  return { rule: "connected_devices-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12ConnectedDevices(record = {}) {
  const score = [record.lastSeenAt, record.status].filter(Boolean).length;
  return { rule: "connected_devices-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
