/** Beds domain service for VitaCare healthcare operations. */
export const BedsFields = ["bedId", "roomId", "bedNumber", "status", "patientId", "admissionId", "lastCleanedAt"];
export const BedsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createBeds(input = {}) {
  const now = new Date().toISOString();
  return {
    bedId: input.bedId ?? null,
    roomId: input.roomId ?? null,
    bedNumber: input.bedNumber ?? null,
    status: input.status ?? null,
    patientId: input.patientId ?? null,
    admissionId: input.admissionId ?? null,
    lastCleanedAt: input.lastCleanedAt ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeBeds(record = {}) {
  const normalized = createBeds(record);
  if (typeof normalized.bedId === "string") normalized.bedId = normalized.bedId.trim();
  if (typeof normalized.roomId === "string") normalized.roomId = normalized.roomId.trim();
  if (typeof normalized.bedNumber === "string") normalized.bedNumber = normalized.bedNumber.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.admissionId === "string") normalized.admissionId = normalized.admissionId.trim();
  if (typeof normalized.lastCleanedAt === "string") normalized.lastCleanedAt = normalized.lastCleanedAt.trim();
  return normalized;
}
export function validateBeds(record = {}) {
  const errors = {};
  if (record.bedId === null || record.bedId === undefined || record.bedId === "") errors.bedId = "bedId is required";
  if (record.roomId === null || record.roomId === undefined || record.roomId === "") errors.roomId = "roomId is required";
  if (record.bedNumber === null || record.bedNumber === undefined || record.bedNumber === "") errors.bedNumber = "bedNumber is required";
  if (record.status === null || record.status === undefined || record.status === "") errors.status = "status is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleBedsRecords = [
  {
    bedId: "BEDID-0001",
    roomId: "ROOMID-0001",
    bedNumber: `bedNumber-$1`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0001",
    admissionId: "ADMISSIONID-0001",
    lastCleanedAt: "2026-09-02",
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0002",
    roomId: "ROOMID-0002",
    bedNumber: `bedNumber-$2`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0002",
    admissionId: "ADMISSIONID-0002",
    lastCleanedAt: "2026-09-03",
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0003",
    roomId: "ROOMID-0003",
    bedNumber: `bedNumber-$3`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0003",
    admissionId: "ADMISSIONID-0003",
    lastCleanedAt: "2026-09-04",
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0004",
    roomId: "ROOMID-0004",
    bedNumber: `bedNumber-$4`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0004",
    admissionId: "ADMISSIONID-0004",
    lastCleanedAt: "2026-09-05",
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0005",
    roomId: "ROOMID-0005",
    bedNumber: `bedNumber-$5`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0005",
    admissionId: "ADMISSIONID-0005",
    lastCleanedAt: "2026-09-06",
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0006",
    roomId: "ROOMID-0006",
    bedNumber: `bedNumber-$6`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0006",
    admissionId: "ADMISSIONID-0006",
    lastCleanedAt: "2026-09-07",
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0007",
    roomId: "ROOMID-0007",
    bedNumber: `bedNumber-$7`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0007",
    admissionId: "ADMISSIONID-0007",
    lastCleanedAt: "2026-09-08",
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0008",
    roomId: "ROOMID-0008",
    bedNumber: `bedNumber-$8`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0008",
    admissionId: "ADMISSIONID-0008",
    lastCleanedAt: "2026-09-09",
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0009",
    roomId: "ROOMID-0009",
    bedNumber: `bedNumber-$9`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0009",
    admissionId: "ADMISSIONID-0009",
    lastCleanedAt: "2026-09-10",
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0010",
    roomId: "ROOMID-0010",
    bedNumber: `bedNumber-$10`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0010",
    admissionId: "ADMISSIONID-0010",
    lastCleanedAt: "2026-09-11",
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0011",
    roomId: "ROOMID-0011",
    bedNumber: `bedNumber-$11`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0011",
    admissionId: "ADMISSIONID-0011",
    lastCleanedAt: "2026-09-12",
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0012",
    roomId: "ROOMID-0012",
    bedNumber: `bedNumber-$12`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0012",
    admissionId: "ADMISSIONID-0012",
    lastCleanedAt: "2026-09-13",
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0013",
    roomId: "ROOMID-0013",
    bedNumber: `bedNumber-$13`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0013",
    admissionId: "ADMISSIONID-0013",
    lastCleanedAt: "2026-09-14",
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0014",
    roomId: "ROOMID-0014",
    bedNumber: `bedNumber-$14`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0014",
    admissionId: "ADMISSIONID-0014",
    lastCleanedAt: "2026-09-15",
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0015",
    roomId: "ROOMID-0015",
    bedNumber: `bedNumber-$15`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0015",
    admissionId: "ADMISSIONID-0015",
    lastCleanedAt: "2026-09-16",
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0016",
    roomId: "ROOMID-0016",
    bedNumber: `bedNumber-$16`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0016",
    admissionId: "ADMISSIONID-0016",
    lastCleanedAt: "2026-09-17",
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0017",
    roomId: "ROOMID-0017",
    bedNumber: `bedNumber-$17`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0017",
    admissionId: "ADMISSIONID-0017",
    lastCleanedAt: "2026-09-18",
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0018",
    roomId: "ROOMID-0018",
    bedNumber: `bedNumber-$18`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0018",
    admissionId: "ADMISSIONID-0018",
    lastCleanedAt: "2026-09-19",
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0019",
    roomId: "ROOMID-0019",
    bedNumber: `bedNumber-$19`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0019",
    admissionId: "ADMISSIONID-0019",
    lastCleanedAt: "2026-09-20",
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0020",
    roomId: "ROOMID-0020",
    bedNumber: `bedNumber-$20`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0020",
    admissionId: "ADMISSIONID-0020",
    lastCleanedAt: "2026-09-21",
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0021",
    roomId: "ROOMID-0021",
    bedNumber: `bedNumber-$21`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0021",
    admissionId: "ADMISSIONID-0021",
    lastCleanedAt: "2026-09-22",
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0022",
    roomId: "ROOMID-0022",
    bedNumber: `bedNumber-$22`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0022",
    admissionId: "ADMISSIONID-0022",
    lastCleanedAt: "2026-09-23",
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0023",
    roomId: "ROOMID-0023",
    bedNumber: `bedNumber-$23`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0023",
    admissionId: "ADMISSIONID-0023",
    lastCleanedAt: "2026-09-24",
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0024",
    roomId: "ROOMID-0024",
    bedNumber: `bedNumber-$24`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0024",
    admissionId: "ADMISSIONID-0024",
    lastCleanedAt: "2026-09-25",
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0025",
    roomId: "ROOMID-0025",
    bedNumber: `bedNumber-$25`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0025",
    admissionId: "ADMISSIONID-0025",
    lastCleanedAt: "2026-09-26",
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0026",
    roomId: "ROOMID-0026",
    bedNumber: `bedNumber-$26`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0026",
    admissionId: "ADMISSIONID-0026",
    lastCleanedAt: "2026-09-27",
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0027",
    roomId: "ROOMID-0027",
    bedNumber: `bedNumber-$27`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0027",
    admissionId: "ADMISSIONID-0027",
    lastCleanedAt: "2026-09-28",
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0028",
    roomId: "ROOMID-0028",
    bedNumber: `bedNumber-$28`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0028",
    admissionId: "ADMISSIONID-0028",
    lastCleanedAt: "2026-09-01",
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0029",
    roomId: "ROOMID-0029",
    bedNumber: `bedNumber-$29`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0029",
    admissionId: "ADMISSIONID-0029",
    lastCleanedAt: "2026-09-02",
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0030",
    roomId: "ROOMID-0030",
    bedNumber: `bedNumber-$30`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0030",
    admissionId: "ADMISSIONID-0030",
    lastCleanedAt: "2026-09-03",
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0031",
    roomId: "ROOMID-0031",
    bedNumber: `bedNumber-$31`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0031",
    admissionId: "ADMISSIONID-0031",
    lastCleanedAt: "2026-09-04",
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0032",
    roomId: "ROOMID-0032",
    bedNumber: `bedNumber-$32`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0032",
    admissionId: "ADMISSIONID-0032",
    lastCleanedAt: "2026-09-05",
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0033",
    roomId: "ROOMID-0033",
    bedNumber: `bedNumber-$33`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0033",
    admissionId: "ADMISSIONID-0033",
    lastCleanedAt: "2026-09-06",
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0034",
    roomId: "ROOMID-0034",
    bedNumber: `bedNumber-$34`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0034",
    admissionId: "ADMISSIONID-0034",
    lastCleanedAt: "2026-09-07",
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0035",
    roomId: "ROOMID-0035",
    bedNumber: `bedNumber-$35`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0035",
    admissionId: "ADMISSIONID-0035",
    lastCleanedAt: "2026-09-08",
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0036",
    roomId: "ROOMID-0036",
    bedNumber: `bedNumber-$36`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0036",
    admissionId: "ADMISSIONID-0036",
    lastCleanedAt: "2026-09-09",
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0037",
    roomId: "ROOMID-0037",
    bedNumber: `bedNumber-$37`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0037",
    admissionId: "ADMISSIONID-0037",
    lastCleanedAt: "2026-09-10",
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0038",
    roomId: "ROOMID-0038",
    bedNumber: `bedNumber-$38`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0038",
    admissionId: "ADMISSIONID-0038",
    lastCleanedAt: "2026-09-11",
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0039",
    roomId: "ROOMID-0039",
    bedNumber: `bedNumber-$39`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0039",
    admissionId: "ADMISSIONID-0039",
    lastCleanedAt: "2026-09-12",
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0040",
    roomId: "ROOMID-0040",
    bedNumber: `bedNumber-$40`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0040",
    admissionId: "ADMISSIONID-0040",
    lastCleanedAt: "2026-09-13",
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0041",
    roomId: "ROOMID-0041",
    bedNumber: `bedNumber-$41`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0041",
    admissionId: "ADMISSIONID-0041",
    lastCleanedAt: "2026-09-14",
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0042",
    roomId: "ROOMID-0042",
    bedNumber: `bedNumber-$42`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0042",
    admissionId: "ADMISSIONID-0042",
    lastCleanedAt: "2026-09-15",
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0043",
    roomId: "ROOMID-0043",
    bedNumber: `bedNumber-$43`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0043",
    admissionId: "ADMISSIONID-0043",
    lastCleanedAt: "2026-09-16",
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0044",
    roomId: "ROOMID-0044",
    bedNumber: `bedNumber-$44`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0044",
    admissionId: "ADMISSIONID-0044",
    lastCleanedAt: "2026-09-17",
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0045",
    roomId: "ROOMID-0045",
    bedNumber: `bedNumber-$45`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0045",
    admissionId: "ADMISSIONID-0045",
    lastCleanedAt: "2026-09-18",
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0046",
    roomId: "ROOMID-0046",
    bedNumber: `bedNumber-$46`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0046",
    admissionId: "ADMISSIONID-0046",
    lastCleanedAt: "2026-09-19",
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0047",
    roomId: "ROOMID-0047",
    bedNumber: `bedNumber-$47`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0047",
    admissionId: "ADMISSIONID-0047",
    lastCleanedAt: "2026-09-20",
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0048",
    roomId: "ROOMID-0048",
    bedNumber: `bedNumber-$48`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0048",
    admissionId: "ADMISSIONID-0048",
    lastCleanedAt: "2026-09-21",
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0049",
    roomId: "ROOMID-0049",
    bedNumber: `bedNumber-$49`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0049",
    admissionId: "ADMISSIONID-0049",
    lastCleanedAt: "2026-09-22",
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0050",
    roomId: "ROOMID-0050",
    bedNumber: `bedNumber-$50`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0050",
    admissionId: "ADMISSIONID-0050",
    lastCleanedAt: "2026-09-23",
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0051",
    roomId: "ROOMID-0051",
    bedNumber: `bedNumber-$51`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0051",
    admissionId: "ADMISSIONID-0051",
    lastCleanedAt: "2026-09-24",
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0052",
    roomId: "ROOMID-0052",
    bedNumber: `bedNumber-$52`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0052",
    admissionId: "ADMISSIONID-0052",
    lastCleanedAt: "2026-09-25",
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0053",
    roomId: "ROOMID-0053",
    bedNumber: `bedNumber-$53`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0053",
    admissionId: "ADMISSIONID-0053",
    lastCleanedAt: "2026-09-26",
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0054",
    roomId: "ROOMID-0054",
    bedNumber: `bedNumber-$54`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0054",
    admissionId: "ADMISSIONID-0054",
    lastCleanedAt: "2026-09-27",
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0055",
    roomId: "ROOMID-0055",
    bedNumber: `bedNumber-$55`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0055",
    admissionId: "ADMISSIONID-0055",
    lastCleanedAt: "2026-09-28",
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0056",
    roomId: "ROOMID-0056",
    bedNumber: `bedNumber-$56`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0056",
    admissionId: "ADMISSIONID-0056",
    lastCleanedAt: "2026-09-01",
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0057",
    roomId: "ROOMID-0057",
    bedNumber: `bedNumber-$57`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0057",
    admissionId: "ADMISSIONID-0057",
    lastCleanedAt: "2026-09-02",
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0058",
    roomId: "ROOMID-0058",
    bedNumber: `bedNumber-$58`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0058",
    admissionId: "ADMISSIONID-0058",
    lastCleanedAt: "2026-09-03",
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0059",
    roomId: "ROOMID-0059",
    bedNumber: `bedNumber-$59`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0059",
    admissionId: "ADMISSIONID-0059",
    lastCleanedAt: "2026-09-04",
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    bedId: "BEDID-0060",
    roomId: "ROOMID-0060",
    bedNumber: `bedNumber-$60`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    patientId: "PATIENTID-0060",
    admissionId: "ADMISSIONID-0060",
    lastCleanedAt: "2026-09-05",
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findBedsById(records, id) {
  return records.find(record => record.bedId === id) ?? null;
}
export function filterBeds(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchBeds(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortBeds(records, field = "bedId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateBeds(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeBeds(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateBeds(records, id, patch = {}) {
  return records.map(record => record.bedId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeBeds(records, id) {
  return records.filter(record => record.bedId !== id);
}
export function upsertBeds(records, record) {
  const existing = findBedsById(records, record.bedId);
  return existing ? updateBeds(records, record.bedId, record) : [...records, normalizeBeds(record)];
}
export function groupBedsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countBedsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupBedsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapBedsToOptions(records, labelField = "roomId") {
  return records.map(record => ({ value: record.bedId, label: String(record[labelField] ?? record.bedId) }));
}
export function mergeBedsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.bedId === record.bedId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditBedsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateBedsCompleteness(record = {}) {
  const required = ["bedId", "roomId", "bedNumber", "status", "patientId"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Beds(record = {}) {
  const score = [record.roomId, record.bedNumber].filter(Boolean).length;
  return { rule: "beds-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Beds(record = {}) {
  const score = [record.bedNumber, record.status].filter(Boolean).length;
  return { rule: "beds-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Beds(record = {}) {
  const score = [record.status, record.patientId].filter(Boolean).length;
  return { rule: "beds-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Beds(record = {}) {
  const score = [record.patientId, record.admissionId].filter(Boolean).length;
  return { rule: "beds-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Beds(record = {}) {
  const score = [record.admissionId, record.lastCleanedAt].filter(Boolean).length;
  return { rule: "beds-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Beds(record = {}) {
  const score = [record.lastCleanedAt, record.bedId].filter(Boolean).length;
  return { rule: "beds-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Beds(record = {}) {
  const score = [record.bedId, record.roomId].filter(Boolean).length;
  return { rule: "beds-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Beds(record = {}) {
  const score = [record.roomId, record.bedNumber].filter(Boolean).length;
  return { rule: "beds-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Beds(record = {}) {
  const score = [record.bedNumber, record.status].filter(Boolean).length;
  return { rule: "beds-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Beds(record = {}) {
  const score = [record.status, record.patientId].filter(Boolean).length;
  return { rule: "beds-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Beds(record = {}) {
  const score = [record.patientId, record.admissionId].filter(Boolean).length;
  return { rule: "beds-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Beds(record = {}) {
  const score = [record.admissionId, record.lastCleanedAt].filter(Boolean).length;
  return { rule: "beds-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
