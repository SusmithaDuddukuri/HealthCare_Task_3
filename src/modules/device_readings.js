/** DeviceReadings domain service for VitaCare healthcare operations. */
export const DeviceReadingsFields = ["readingId", "patientId", "deviceId", "metric", "value", "unit", "recordedAt"];
export const DeviceReadingsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createDeviceReadings(input = {}) {
  const now = new Date().toISOString();
  return {
    readingId: input.readingId ?? null,
    patientId: input.patientId ?? null,
    deviceId: input.deviceId ?? null,
    metric: input.metric ?? null,
    value: input.value ?? null,
    unit: input.unit ?? null,
    recordedAt: input.recordedAt ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeDeviceReadings(record = {}) {
  const normalized = createDeviceReadings(record);
  if (typeof normalized.readingId === "string") normalized.readingId = normalized.readingId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.deviceId === "string") normalized.deviceId = normalized.deviceId.trim();
  if (typeof normalized.metric === "string") normalized.metric = normalized.metric.trim();
  if (typeof normalized.value === "string") normalized.value = normalized.value.trim();
  if (typeof normalized.unit === "string") normalized.unit = normalized.unit.trim();
  if (typeof normalized.recordedAt === "string") normalized.recordedAt = normalized.recordedAt.trim();
  return normalized;
}
export function validateDeviceReadings(record = {}) {
  const errors = {};
  if (record.readingId === null || record.readingId === undefined || record.readingId === "") errors.readingId = "readingId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.deviceId === null || record.deviceId === undefined || record.deviceId === "") errors.deviceId = "deviceId is required";
  if (record.metric === null || record.metric === undefined || record.metric === "") errors.metric = "metric is required";
  if (record.value === null || record.value === undefined || record.value === "") errors.value = "value is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleDeviceReadingsRecords = [
  {
    readingId: "READINGID-0001",
    patientId: "PATIENTID-0001",
    deviceId: "DEVICEID-0001",
    metric: `metric $1`,
    value: `Value-$1`,
    unit: `unit-$1`,
    recordedAt: "2026-09-02",
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0002",
    patientId: "PATIENTID-0002",
    deviceId: "DEVICEID-0002",
    metric: `metric $2`,
    value: `Value-$2`,
    unit: `unit-$2`,
    recordedAt: "2026-09-03",
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0003",
    patientId: "PATIENTID-0003",
    deviceId: "DEVICEID-0003",
    metric: `metric $3`,
    value: `Value-$3`,
    unit: `unit-$3`,
    recordedAt: "2026-09-04",
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0004",
    patientId: "PATIENTID-0004",
    deviceId: "DEVICEID-0004",
    metric: `metric $4`,
    value: `Value-$4`,
    unit: `unit-$4`,
    recordedAt: "2026-09-05",
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0005",
    patientId: "PATIENTID-0005",
    deviceId: "DEVICEID-0005",
    metric: `metric $5`,
    value: `Value-$5`,
    unit: `unit-$5`,
    recordedAt: "2026-09-06",
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0006",
    patientId: "PATIENTID-0006",
    deviceId: "DEVICEID-0006",
    metric: `metric $6`,
    value: `Value-$6`,
    unit: `unit-$6`,
    recordedAt: "2026-09-07",
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0007",
    patientId: "PATIENTID-0007",
    deviceId: "DEVICEID-0007",
    metric: `metric $7`,
    value: `Value-$7`,
    unit: `unit-$7`,
    recordedAt: "2026-09-08",
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0008",
    patientId: "PATIENTID-0008",
    deviceId: "DEVICEID-0008",
    metric: `metric $8`,
    value: `Value-$8`,
    unit: `unit-$8`,
    recordedAt: "2026-09-09",
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0009",
    patientId: "PATIENTID-0009",
    deviceId: "DEVICEID-0009",
    metric: `metric $9`,
    value: `Value-$9`,
    unit: `unit-$9`,
    recordedAt: "2026-09-10",
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0010",
    patientId: "PATIENTID-0010",
    deviceId: "DEVICEID-0010",
    metric: `metric $10`,
    value: `Value-$10`,
    unit: `unit-$10`,
    recordedAt: "2026-09-11",
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0011",
    patientId: "PATIENTID-0011",
    deviceId: "DEVICEID-0011",
    metric: `metric $11`,
    value: `Value-$11`,
    unit: `unit-$11`,
    recordedAt: "2026-09-12",
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0012",
    patientId: "PATIENTID-0012",
    deviceId: "DEVICEID-0012",
    metric: `metric $12`,
    value: `Value-$12`,
    unit: `unit-$12`,
    recordedAt: "2026-09-13",
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0013",
    patientId: "PATIENTID-0013",
    deviceId: "DEVICEID-0013",
    metric: `metric $13`,
    value: `Value-$13`,
    unit: `unit-$13`,
    recordedAt: "2026-09-14",
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0014",
    patientId: "PATIENTID-0014",
    deviceId: "DEVICEID-0014",
    metric: `metric $14`,
    value: `Value-$14`,
    unit: `unit-$14`,
    recordedAt: "2026-09-15",
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0015",
    patientId: "PATIENTID-0015",
    deviceId: "DEVICEID-0015",
    metric: `metric $15`,
    value: `Value-$15`,
    unit: `unit-$15`,
    recordedAt: "2026-09-16",
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0016",
    patientId: "PATIENTID-0016",
    deviceId: "DEVICEID-0016",
    metric: `metric $16`,
    value: `Value-$16`,
    unit: `unit-$16`,
    recordedAt: "2026-09-17",
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0017",
    patientId: "PATIENTID-0017",
    deviceId: "DEVICEID-0017",
    metric: `metric $17`,
    value: `Value-$17`,
    unit: `unit-$17`,
    recordedAt: "2026-09-18",
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0018",
    patientId: "PATIENTID-0018",
    deviceId: "DEVICEID-0018",
    metric: `metric $18`,
    value: `Value-$18`,
    unit: `unit-$18`,
    recordedAt: "2026-09-19",
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0019",
    patientId: "PATIENTID-0019",
    deviceId: "DEVICEID-0019",
    metric: `metric $19`,
    value: `Value-$19`,
    unit: `unit-$19`,
    recordedAt: "2026-09-20",
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0020",
    patientId: "PATIENTID-0020",
    deviceId: "DEVICEID-0020",
    metric: `metric $20`,
    value: `Value-$20`,
    unit: `unit-$20`,
    recordedAt: "2026-09-21",
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0021",
    patientId: "PATIENTID-0021",
    deviceId: "DEVICEID-0021",
    metric: `metric $21`,
    value: `Value-$21`,
    unit: `unit-$21`,
    recordedAt: "2026-09-22",
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0022",
    patientId: "PATIENTID-0022",
    deviceId: "DEVICEID-0022",
    metric: `metric $22`,
    value: `Value-$22`,
    unit: `unit-$22`,
    recordedAt: "2026-09-23",
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0023",
    patientId: "PATIENTID-0023",
    deviceId: "DEVICEID-0023",
    metric: `metric $23`,
    value: `Value-$23`,
    unit: `unit-$23`,
    recordedAt: "2026-09-24",
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0024",
    patientId: "PATIENTID-0024",
    deviceId: "DEVICEID-0024",
    metric: `metric $24`,
    value: `Value-$24`,
    unit: `unit-$24`,
    recordedAt: "2026-09-25",
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0025",
    patientId: "PATIENTID-0025",
    deviceId: "DEVICEID-0025",
    metric: `metric $25`,
    value: `Value-$25`,
    unit: `unit-$25`,
    recordedAt: "2026-09-26",
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0026",
    patientId: "PATIENTID-0026",
    deviceId: "DEVICEID-0026",
    metric: `metric $26`,
    value: `Value-$26`,
    unit: `unit-$26`,
    recordedAt: "2026-09-27",
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0027",
    patientId: "PATIENTID-0027",
    deviceId: "DEVICEID-0027",
    metric: `metric $27`,
    value: `Value-$27`,
    unit: `unit-$27`,
    recordedAt: "2026-09-28",
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0028",
    patientId: "PATIENTID-0028",
    deviceId: "DEVICEID-0028",
    metric: `metric $28`,
    value: `Value-$28`,
    unit: `unit-$28`,
    recordedAt: "2026-09-01",
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0029",
    patientId: "PATIENTID-0029",
    deviceId: "DEVICEID-0029",
    metric: `metric $29`,
    value: `Value-$29`,
    unit: `unit-$29`,
    recordedAt: "2026-09-02",
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0030",
    patientId: "PATIENTID-0030",
    deviceId: "DEVICEID-0030",
    metric: `metric $30`,
    value: `Value-$30`,
    unit: `unit-$30`,
    recordedAt: "2026-09-03",
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0031",
    patientId: "PATIENTID-0031",
    deviceId: "DEVICEID-0031",
    metric: `metric $31`,
    value: `Value-$31`,
    unit: `unit-$31`,
    recordedAt: "2026-09-04",
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0032",
    patientId: "PATIENTID-0032",
    deviceId: "DEVICEID-0032",
    metric: `metric $32`,
    value: `Value-$32`,
    unit: `unit-$32`,
    recordedAt: "2026-09-05",
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0033",
    patientId: "PATIENTID-0033",
    deviceId: "DEVICEID-0033",
    metric: `metric $33`,
    value: `Value-$33`,
    unit: `unit-$33`,
    recordedAt: "2026-09-06",
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0034",
    patientId: "PATIENTID-0034",
    deviceId: "DEVICEID-0034",
    metric: `metric $34`,
    value: `Value-$34`,
    unit: `unit-$34`,
    recordedAt: "2026-09-07",
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0035",
    patientId: "PATIENTID-0035",
    deviceId: "DEVICEID-0035",
    metric: `metric $35`,
    value: `Value-$35`,
    unit: `unit-$35`,
    recordedAt: "2026-09-08",
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0036",
    patientId: "PATIENTID-0036",
    deviceId: "DEVICEID-0036",
    metric: `metric $36`,
    value: `Value-$36`,
    unit: `unit-$36`,
    recordedAt: "2026-09-09",
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0037",
    patientId: "PATIENTID-0037",
    deviceId: "DEVICEID-0037",
    metric: `metric $37`,
    value: `Value-$37`,
    unit: `unit-$37`,
    recordedAt: "2026-09-10",
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0038",
    patientId: "PATIENTID-0038",
    deviceId: "DEVICEID-0038",
    metric: `metric $38`,
    value: `Value-$38`,
    unit: `unit-$38`,
    recordedAt: "2026-09-11",
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0039",
    patientId: "PATIENTID-0039",
    deviceId: "DEVICEID-0039",
    metric: `metric $39`,
    value: `Value-$39`,
    unit: `unit-$39`,
    recordedAt: "2026-09-12",
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0040",
    patientId: "PATIENTID-0040",
    deviceId: "DEVICEID-0040",
    metric: `metric $40`,
    value: `Value-$40`,
    unit: `unit-$40`,
    recordedAt: "2026-09-13",
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0041",
    patientId: "PATIENTID-0041",
    deviceId: "DEVICEID-0041",
    metric: `metric $41`,
    value: `Value-$41`,
    unit: `unit-$41`,
    recordedAt: "2026-09-14",
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0042",
    patientId: "PATIENTID-0042",
    deviceId: "DEVICEID-0042",
    metric: `metric $42`,
    value: `Value-$42`,
    unit: `unit-$42`,
    recordedAt: "2026-09-15",
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0043",
    patientId: "PATIENTID-0043",
    deviceId: "DEVICEID-0043",
    metric: `metric $43`,
    value: `Value-$43`,
    unit: `unit-$43`,
    recordedAt: "2026-09-16",
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0044",
    patientId: "PATIENTID-0044",
    deviceId: "DEVICEID-0044",
    metric: `metric $44`,
    value: `Value-$44`,
    unit: `unit-$44`,
    recordedAt: "2026-09-17",
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0045",
    patientId: "PATIENTID-0045",
    deviceId: "DEVICEID-0045",
    metric: `metric $45`,
    value: `Value-$45`,
    unit: `unit-$45`,
    recordedAt: "2026-09-18",
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0046",
    patientId: "PATIENTID-0046",
    deviceId: "DEVICEID-0046",
    metric: `metric $46`,
    value: `Value-$46`,
    unit: `unit-$46`,
    recordedAt: "2026-09-19",
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0047",
    patientId: "PATIENTID-0047",
    deviceId: "DEVICEID-0047",
    metric: `metric $47`,
    value: `Value-$47`,
    unit: `unit-$47`,
    recordedAt: "2026-09-20",
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0048",
    patientId: "PATIENTID-0048",
    deviceId: "DEVICEID-0048",
    metric: `metric $48`,
    value: `Value-$48`,
    unit: `unit-$48`,
    recordedAt: "2026-09-21",
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0049",
    patientId: "PATIENTID-0049",
    deviceId: "DEVICEID-0049",
    metric: `metric $49`,
    value: `Value-$49`,
    unit: `unit-$49`,
    recordedAt: "2026-09-22",
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0050",
    patientId: "PATIENTID-0050",
    deviceId: "DEVICEID-0050",
    metric: `metric $50`,
    value: `Value-$50`,
    unit: `unit-$50`,
    recordedAt: "2026-09-23",
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0051",
    patientId: "PATIENTID-0051",
    deviceId: "DEVICEID-0051",
    metric: `metric $51`,
    value: `Value-$51`,
    unit: `unit-$51`,
    recordedAt: "2026-09-24",
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0052",
    patientId: "PATIENTID-0052",
    deviceId: "DEVICEID-0052",
    metric: `metric $52`,
    value: `Value-$52`,
    unit: `unit-$52`,
    recordedAt: "2026-09-25",
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0053",
    patientId: "PATIENTID-0053",
    deviceId: "DEVICEID-0053",
    metric: `metric $53`,
    value: `Value-$53`,
    unit: `unit-$53`,
    recordedAt: "2026-09-26",
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0054",
    patientId: "PATIENTID-0054",
    deviceId: "DEVICEID-0054",
    metric: `metric $54`,
    value: `Value-$54`,
    unit: `unit-$54`,
    recordedAt: "2026-09-27",
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0055",
    patientId: "PATIENTID-0055",
    deviceId: "DEVICEID-0055",
    metric: `metric $55`,
    value: `Value-$55`,
    unit: `unit-$55`,
    recordedAt: "2026-09-28",
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0056",
    patientId: "PATIENTID-0056",
    deviceId: "DEVICEID-0056",
    metric: `metric $56`,
    value: `Value-$56`,
    unit: `unit-$56`,
    recordedAt: "2026-09-01",
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0057",
    patientId: "PATIENTID-0057",
    deviceId: "DEVICEID-0057",
    metric: `metric $57`,
    value: `Value-$57`,
    unit: `unit-$57`,
    recordedAt: "2026-09-02",
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0058",
    patientId: "PATIENTID-0058",
    deviceId: "DEVICEID-0058",
    metric: `metric $58`,
    value: `Value-$58`,
    unit: `unit-$58`,
    recordedAt: "2026-09-03",
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0059",
    patientId: "PATIENTID-0059",
    deviceId: "DEVICEID-0059",
    metric: `metric $59`,
    value: `Value-$59`,
    unit: `unit-$59`,
    recordedAt: "2026-09-04",
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    readingId: "READINGID-0060",
    patientId: "PATIENTID-0060",
    deviceId: "DEVICEID-0060",
    metric: `metric $60`,
    value: `Value-$60`,
    unit: `unit-$60`,
    recordedAt: "2026-09-05",
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findDeviceReadingsById(records, id) {
  return records.find(record => record.readingId === id) ?? null;
}
export function filterDeviceReadings(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchDeviceReadings(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortDeviceReadings(records, field = "readingId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateDeviceReadings(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeDeviceReadings(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateDeviceReadings(records, id, patch = {}) {
  return records.map(record => record.readingId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeDeviceReadings(records, id) {
  return records.filter(record => record.readingId !== id);
}
export function upsertDeviceReadings(records, record) {
  const existing = findDeviceReadingsById(records, record.readingId);
  return existing ? updateDeviceReadings(records, record.readingId, record) : [...records, normalizeDeviceReadings(record)];
}
export function groupDeviceReadingsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countDeviceReadingsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupDeviceReadingsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapDeviceReadingsToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.readingId, label: String(record[labelField] ?? record.readingId) }));
}
export function mergeDeviceReadingsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.readingId === record.readingId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditDeviceReadingsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateDeviceReadingsCompleteness(record = {}) {
  const required = ["readingId", "patientId", "deviceId", "metric", "value"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1DeviceReadings(record = {}) {
  const score = [record.patientId, record.deviceId].filter(Boolean).length;
  return { rule: "device_readings-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2DeviceReadings(record = {}) {
  const score = [record.deviceId, record.metric].filter(Boolean).length;
  return { rule: "device_readings-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3DeviceReadings(record = {}) {
  const score = [record.metric, record.value].filter(Boolean).length;
  return { rule: "device_readings-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4DeviceReadings(record = {}) {
  const score = [record.value, record.unit].filter(Boolean).length;
  return { rule: "device_readings-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5DeviceReadings(record = {}) {
  const score = [record.unit, record.recordedAt].filter(Boolean).length;
  return { rule: "device_readings-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6DeviceReadings(record = {}) {
  const score = [record.recordedAt, record.readingId].filter(Boolean).length;
  return { rule: "device_readings-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7DeviceReadings(record = {}) {
  const score = [record.readingId, record.patientId].filter(Boolean).length;
  return { rule: "device_readings-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8DeviceReadings(record = {}) {
  const score = [record.patientId, record.deviceId].filter(Boolean).length;
  return { rule: "device_readings-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9DeviceReadings(record = {}) {
  const score = [record.deviceId, record.metric].filter(Boolean).length;
  return { rule: "device_readings-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10DeviceReadings(record = {}) {
  const score = [record.metric, record.value].filter(Boolean).length;
  return { rule: "device_readings-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11DeviceReadings(record = {}) {
  const score = [record.value, record.unit].filter(Boolean).length;
  return { rule: "device_readings-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12DeviceReadings(record = {}) {
  const score = [record.unit, record.recordedAt].filter(Boolean).length;
  return { rule: "device_readings-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
