/** AnesthesiaRecords domain service for VitaCare healthcare operations. */
export const AnesthesiaRecordsFields = ["anesthesiaId", "surgeryId", "patientId", "anesthetistId", "method", "startAt", "status"];
export const AnesthesiaRecordsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createAnesthesiaRecords(input = {}) {
  const now = new Date().toISOString();
  return {
    anesthesiaId: input.anesthesiaId ?? null,
    surgeryId: input.surgeryId ?? null,
    patientId: input.patientId ?? null,
    anesthetistId: input.anesthetistId ?? null,
    method: input.method ?? null,
    startAt: input.startAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeAnesthesiaRecords(record = {}) {
  const normalized = createAnesthesiaRecords(record);
  if (typeof normalized.anesthesiaId === "string") normalized.anesthesiaId = normalized.anesthesiaId.trim();
  if (typeof normalized.surgeryId === "string") normalized.surgeryId = normalized.surgeryId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.anesthetistId === "string") normalized.anesthetistId = normalized.anesthetistId.trim();
  if (typeof normalized.method === "string") normalized.method = normalized.method.trim();
  if (typeof normalized.startAt === "string") normalized.startAt = normalized.startAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateAnesthesiaRecords(record = {}) {
  const errors = {};
  if (record.anesthesiaId === null || record.anesthesiaId === undefined || record.anesthesiaId === "") errors.anesthesiaId = "anesthesiaId is required";
  if (record.surgeryId === null || record.surgeryId === undefined || record.surgeryId === "") errors.surgeryId = "surgeryId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.anesthetistId === null || record.anesthetistId === undefined || record.anesthetistId === "") errors.anesthetistId = "anesthetistId is required";
  if (record.method === null || record.method === undefined || record.method === "") errors.method = "method is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleAnesthesiaRecordsRecords = [
  {
    anesthesiaId: "ANESTHESIAID-0001",
    surgeryId: "SURGERYID-0001",
    patientId: "PATIENTID-0001",
    anesthetistId: "ANESTHETISTID-0001",
    method: `method-$1`,
    startAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0002",
    surgeryId: "SURGERYID-0002",
    patientId: "PATIENTID-0002",
    anesthetistId: "ANESTHETISTID-0002",
    method: `method-$2`,
    startAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0003",
    surgeryId: "SURGERYID-0003",
    patientId: "PATIENTID-0003",
    anesthetistId: "ANESTHETISTID-0003",
    method: `method-$3`,
    startAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0004",
    surgeryId: "SURGERYID-0004",
    patientId: "PATIENTID-0004",
    anesthetistId: "ANESTHETISTID-0004",
    method: `method-$4`,
    startAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0005",
    surgeryId: "SURGERYID-0005",
    patientId: "PATIENTID-0005",
    anesthetistId: "ANESTHETISTID-0005",
    method: `method-$5`,
    startAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0006",
    surgeryId: "SURGERYID-0006",
    patientId: "PATIENTID-0006",
    anesthetistId: "ANESTHETISTID-0006",
    method: `method-$6`,
    startAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0007",
    surgeryId: "SURGERYID-0007",
    patientId: "PATIENTID-0007",
    anesthetistId: "ANESTHETISTID-0007",
    method: `method-$7`,
    startAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0008",
    surgeryId: "SURGERYID-0008",
    patientId: "PATIENTID-0008",
    anesthetistId: "ANESTHETISTID-0008",
    method: `method-$8`,
    startAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0009",
    surgeryId: "SURGERYID-0009",
    patientId: "PATIENTID-0009",
    anesthetistId: "ANESTHETISTID-0009",
    method: `method-$9`,
    startAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0010",
    surgeryId: "SURGERYID-0010",
    patientId: "PATIENTID-0010",
    anesthetistId: "ANESTHETISTID-0010",
    method: `method-$10`,
    startAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0011",
    surgeryId: "SURGERYID-0011",
    patientId: "PATIENTID-0011",
    anesthetistId: "ANESTHETISTID-0011",
    method: `method-$11`,
    startAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0012",
    surgeryId: "SURGERYID-0012",
    patientId: "PATIENTID-0012",
    anesthetistId: "ANESTHETISTID-0012",
    method: `method-$12`,
    startAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0013",
    surgeryId: "SURGERYID-0013",
    patientId: "PATIENTID-0013",
    anesthetistId: "ANESTHETISTID-0013",
    method: `method-$13`,
    startAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0014",
    surgeryId: "SURGERYID-0014",
    patientId: "PATIENTID-0014",
    anesthetistId: "ANESTHETISTID-0014",
    method: `method-$14`,
    startAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0015",
    surgeryId: "SURGERYID-0015",
    patientId: "PATIENTID-0015",
    anesthetistId: "ANESTHETISTID-0015",
    method: `method-$15`,
    startAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0016",
    surgeryId: "SURGERYID-0016",
    patientId: "PATIENTID-0016",
    anesthetistId: "ANESTHETISTID-0016",
    method: `method-$16`,
    startAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0017",
    surgeryId: "SURGERYID-0017",
    patientId: "PATIENTID-0017",
    anesthetistId: "ANESTHETISTID-0017",
    method: `method-$17`,
    startAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0018",
    surgeryId: "SURGERYID-0018",
    patientId: "PATIENTID-0018",
    anesthetistId: "ANESTHETISTID-0018",
    method: `method-$18`,
    startAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0019",
    surgeryId: "SURGERYID-0019",
    patientId: "PATIENTID-0019",
    anesthetistId: "ANESTHETISTID-0019",
    method: `method-$19`,
    startAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0020",
    surgeryId: "SURGERYID-0020",
    patientId: "PATIENTID-0020",
    anesthetistId: "ANESTHETISTID-0020",
    method: `method-$20`,
    startAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0021",
    surgeryId: "SURGERYID-0021",
    patientId: "PATIENTID-0021",
    anesthetistId: "ANESTHETISTID-0021",
    method: `method-$21`,
    startAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0022",
    surgeryId: "SURGERYID-0022",
    patientId: "PATIENTID-0022",
    anesthetistId: "ANESTHETISTID-0022",
    method: `method-$22`,
    startAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0023",
    surgeryId: "SURGERYID-0023",
    patientId: "PATIENTID-0023",
    anesthetistId: "ANESTHETISTID-0023",
    method: `method-$23`,
    startAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0024",
    surgeryId: "SURGERYID-0024",
    patientId: "PATIENTID-0024",
    anesthetistId: "ANESTHETISTID-0024",
    method: `method-$24`,
    startAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0025",
    surgeryId: "SURGERYID-0025",
    patientId: "PATIENTID-0025",
    anesthetistId: "ANESTHETISTID-0025",
    method: `method-$25`,
    startAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0026",
    surgeryId: "SURGERYID-0026",
    patientId: "PATIENTID-0026",
    anesthetistId: "ANESTHETISTID-0026",
    method: `method-$26`,
    startAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0027",
    surgeryId: "SURGERYID-0027",
    patientId: "PATIENTID-0027",
    anesthetistId: "ANESTHETISTID-0027",
    method: `method-$27`,
    startAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0028",
    surgeryId: "SURGERYID-0028",
    patientId: "PATIENTID-0028",
    anesthetistId: "ANESTHETISTID-0028",
    method: `method-$28`,
    startAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0029",
    surgeryId: "SURGERYID-0029",
    patientId: "PATIENTID-0029",
    anesthetistId: "ANESTHETISTID-0029",
    method: `method-$29`,
    startAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0030",
    surgeryId: "SURGERYID-0030",
    patientId: "PATIENTID-0030",
    anesthetistId: "ANESTHETISTID-0030",
    method: `method-$30`,
    startAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0031",
    surgeryId: "SURGERYID-0031",
    patientId: "PATIENTID-0031",
    anesthetistId: "ANESTHETISTID-0031",
    method: `method-$31`,
    startAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0032",
    surgeryId: "SURGERYID-0032",
    patientId: "PATIENTID-0032",
    anesthetistId: "ANESTHETISTID-0032",
    method: `method-$32`,
    startAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0033",
    surgeryId: "SURGERYID-0033",
    patientId: "PATIENTID-0033",
    anesthetistId: "ANESTHETISTID-0033",
    method: `method-$33`,
    startAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0034",
    surgeryId: "SURGERYID-0034",
    patientId: "PATIENTID-0034",
    anesthetistId: "ANESTHETISTID-0034",
    method: `method-$34`,
    startAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0035",
    surgeryId: "SURGERYID-0035",
    patientId: "PATIENTID-0035",
    anesthetistId: "ANESTHETISTID-0035",
    method: `method-$35`,
    startAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0036",
    surgeryId: "SURGERYID-0036",
    patientId: "PATIENTID-0036",
    anesthetistId: "ANESTHETISTID-0036",
    method: `method-$36`,
    startAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0037",
    surgeryId: "SURGERYID-0037",
    patientId: "PATIENTID-0037",
    anesthetistId: "ANESTHETISTID-0037",
    method: `method-$37`,
    startAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0038",
    surgeryId: "SURGERYID-0038",
    patientId: "PATIENTID-0038",
    anesthetistId: "ANESTHETISTID-0038",
    method: `method-$38`,
    startAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0039",
    surgeryId: "SURGERYID-0039",
    patientId: "PATIENTID-0039",
    anesthetistId: "ANESTHETISTID-0039",
    method: `method-$39`,
    startAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0040",
    surgeryId: "SURGERYID-0040",
    patientId: "PATIENTID-0040",
    anesthetistId: "ANESTHETISTID-0040",
    method: `method-$40`,
    startAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0041",
    surgeryId: "SURGERYID-0041",
    patientId: "PATIENTID-0041",
    anesthetistId: "ANESTHETISTID-0041",
    method: `method-$41`,
    startAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0042",
    surgeryId: "SURGERYID-0042",
    patientId: "PATIENTID-0042",
    anesthetistId: "ANESTHETISTID-0042",
    method: `method-$42`,
    startAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0043",
    surgeryId: "SURGERYID-0043",
    patientId: "PATIENTID-0043",
    anesthetistId: "ANESTHETISTID-0043",
    method: `method-$43`,
    startAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0044",
    surgeryId: "SURGERYID-0044",
    patientId: "PATIENTID-0044",
    anesthetistId: "ANESTHETISTID-0044",
    method: `method-$44`,
    startAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0045",
    surgeryId: "SURGERYID-0045",
    patientId: "PATIENTID-0045",
    anesthetistId: "ANESTHETISTID-0045",
    method: `method-$45`,
    startAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0046",
    surgeryId: "SURGERYID-0046",
    patientId: "PATIENTID-0046",
    anesthetistId: "ANESTHETISTID-0046",
    method: `method-$46`,
    startAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0047",
    surgeryId: "SURGERYID-0047",
    patientId: "PATIENTID-0047",
    anesthetistId: "ANESTHETISTID-0047",
    method: `method-$47`,
    startAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0048",
    surgeryId: "SURGERYID-0048",
    patientId: "PATIENTID-0048",
    anesthetistId: "ANESTHETISTID-0048",
    method: `method-$48`,
    startAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0049",
    surgeryId: "SURGERYID-0049",
    patientId: "PATIENTID-0049",
    anesthetistId: "ANESTHETISTID-0049",
    method: `method-$49`,
    startAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0050",
    surgeryId: "SURGERYID-0050",
    patientId: "PATIENTID-0050",
    anesthetistId: "ANESTHETISTID-0050",
    method: `method-$50`,
    startAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0051",
    surgeryId: "SURGERYID-0051",
    patientId: "PATIENTID-0051",
    anesthetistId: "ANESTHETISTID-0051",
    method: `method-$51`,
    startAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0052",
    surgeryId: "SURGERYID-0052",
    patientId: "PATIENTID-0052",
    anesthetistId: "ANESTHETISTID-0052",
    method: `method-$52`,
    startAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0053",
    surgeryId: "SURGERYID-0053",
    patientId: "PATIENTID-0053",
    anesthetistId: "ANESTHETISTID-0053",
    method: `method-$53`,
    startAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0054",
    surgeryId: "SURGERYID-0054",
    patientId: "PATIENTID-0054",
    anesthetistId: "ANESTHETISTID-0054",
    method: `method-$54`,
    startAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0055",
    surgeryId: "SURGERYID-0055",
    patientId: "PATIENTID-0055",
    anesthetistId: "ANESTHETISTID-0055",
    method: `method-$55`,
    startAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0056",
    surgeryId: "SURGERYID-0056",
    patientId: "PATIENTID-0056",
    anesthetistId: "ANESTHETISTID-0056",
    method: `method-$56`,
    startAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0057",
    surgeryId: "SURGERYID-0057",
    patientId: "PATIENTID-0057",
    anesthetistId: "ANESTHETISTID-0057",
    method: `method-$57`,
    startAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0058",
    surgeryId: "SURGERYID-0058",
    patientId: "PATIENTID-0058",
    anesthetistId: "ANESTHETISTID-0058",
    method: `method-$58`,
    startAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0059",
    surgeryId: "SURGERYID-0059",
    patientId: "PATIENTID-0059",
    anesthetistId: "ANESTHETISTID-0059",
    method: `method-$59`,
    startAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    anesthesiaId: "ANESTHESIAID-0060",
    surgeryId: "SURGERYID-0060",
    patientId: "PATIENTID-0060",
    anesthetistId: "ANESTHETISTID-0060",
    method: `method-$60`,
    startAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findAnesthesiaRecordsById(records, id) {
  return records.find(record => record.anesthesiaId === id) ?? null;
}
export function filterAnesthesiaRecords(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchAnesthesiaRecords(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortAnesthesiaRecords(records, field = "anesthesiaId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateAnesthesiaRecords(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeAnesthesiaRecords(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateAnesthesiaRecords(records, id, patch = {}) {
  return records.map(record => record.anesthesiaId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeAnesthesiaRecords(records, id) {
  return records.filter(record => record.anesthesiaId !== id);
}
export function upsertAnesthesiaRecords(records, record) {
  const existing = findAnesthesiaRecordsById(records, record.anesthesiaId);
  return existing ? updateAnesthesiaRecords(records, record.anesthesiaId, record) : [...records, normalizeAnesthesiaRecords(record)];
}
export function groupAnesthesiaRecordsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countAnesthesiaRecordsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupAnesthesiaRecordsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapAnesthesiaRecordsToOptions(records, labelField = "surgeryId") {
  return records.map(record => ({ value: record.anesthesiaId, label: String(record[labelField] ?? record.anesthesiaId) }));
}
export function mergeAnesthesiaRecordsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.anesthesiaId === record.anesthesiaId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditAnesthesiaRecordsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateAnesthesiaRecordsCompleteness(record = {}) {
  const required = ["anesthesiaId", "surgeryId", "patientId", "anesthetistId", "method"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1AnesthesiaRecords(record = {}) {
  const score = [record.surgeryId, record.patientId].filter(Boolean).length;
  return { rule: "anesthesia_records-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2AnesthesiaRecords(record = {}) {
  const score = [record.patientId, record.anesthetistId].filter(Boolean).length;
  return { rule: "anesthesia_records-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3AnesthesiaRecords(record = {}) {
  const score = [record.anesthetistId, record.method].filter(Boolean).length;
  return { rule: "anesthesia_records-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4AnesthesiaRecords(record = {}) {
  const score = [record.method, record.startAt].filter(Boolean).length;
  return { rule: "anesthesia_records-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5AnesthesiaRecords(record = {}) {
  const score = [record.startAt, record.status].filter(Boolean).length;
  return { rule: "anesthesia_records-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6AnesthesiaRecords(record = {}) {
  const score = [record.status, record.anesthesiaId].filter(Boolean).length;
  return { rule: "anesthesia_records-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7AnesthesiaRecords(record = {}) {
  const score = [record.anesthesiaId, record.surgeryId].filter(Boolean).length;
  return { rule: "anesthesia_records-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8AnesthesiaRecords(record = {}) {
  const score = [record.surgeryId, record.patientId].filter(Boolean).length;
  return { rule: "anesthesia_records-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9AnesthesiaRecords(record = {}) {
  const score = [record.patientId, record.anesthetistId].filter(Boolean).length;
  return { rule: "anesthesia_records-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10AnesthesiaRecords(record = {}) {
  const score = [record.anesthetistId, record.method].filter(Boolean).length;
  return { rule: "anesthesia_records-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11AnesthesiaRecords(record = {}) {
  const score = [record.method, record.startAt].filter(Boolean).length;
  return { rule: "anesthesia_records-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12AnesthesiaRecords(record = {}) {
  const score = [record.startAt, record.status].filter(Boolean).length;
  return { rule: "anesthesia_records-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
