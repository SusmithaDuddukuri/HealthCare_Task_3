/** Vitals domain service for VitaCare healthcare operations. */
export const VitalsFields = ["vitalId", "patientId", "recordedAt", "temperature", "heartRate", "systolic", "diastolic"];
export const VitalsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createVitals(input = {}) {
  const now = new Date().toISOString();
  return {
    vitalId: input.vitalId ?? null,
    patientId: input.patientId ?? null,
    recordedAt: input.recordedAt ?? null,
    temperature: input.temperature ?? null,
    heartRate: input.heartRate ?? null,
    systolic: input.systolic ?? null,
    diastolic: input.diastolic ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeVitals(record = {}) {
  const normalized = createVitals(record);
  if (typeof normalized.vitalId === "string") normalized.vitalId = normalized.vitalId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.recordedAt === "string") normalized.recordedAt = normalized.recordedAt.trim();
  if (typeof normalized.temperature === "string") normalized.temperature = normalized.temperature.trim();
  if (typeof normalized.heartRate === "string") normalized.heartRate = normalized.heartRate.trim();
  if (typeof normalized.systolic === "string") normalized.systolic = normalized.systolic.trim();
  if (typeof normalized.diastolic === "string") normalized.diastolic = normalized.diastolic.trim();
  return normalized;
}
export function validateVitals(record = {}) {
  const errors = {};
  if (record.vitalId === null || record.vitalId === undefined || record.vitalId === "") errors.vitalId = "vitalId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.recordedAt === null || record.recordedAt === undefined || record.recordedAt === "") errors.recordedAt = "recordedAt is required";
  if (record.temperature === null || record.temperature === undefined || record.temperature === "") errors.temperature = "temperature is required";
  if (record.heartRate === null || record.heartRate === undefined || record.heartRate === "") errors.heartRate = "heartRate is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleVitalsRecords = [
  {
    vitalId: "VITALID-0001",
    patientId: "PATIENTID-0001",
    recordedAt: "2026-09-02",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0002",
    patientId: "PATIENTID-0002",
    recordedAt: "2026-09-03",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0003",
    patientId: "PATIENTID-0003",
    recordedAt: "2026-09-04",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0004",
    patientId: "PATIENTID-0004",
    recordedAt: "2026-09-05",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0005",
    patientId: "PATIENTID-0005",
    recordedAt: "2026-09-06",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0006",
    patientId: "PATIENTID-0006",
    recordedAt: "2026-09-07",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0007",
    patientId: "PATIENTID-0007",
    recordedAt: "2026-09-08",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0008",
    patientId: "PATIENTID-0008",
    recordedAt: "2026-09-09",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0009",
    patientId: "PATIENTID-0009",
    recordedAt: "2026-09-10",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0010",
    patientId: "PATIENTID-0010",
    recordedAt: "2026-09-11",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0011",
    patientId: "PATIENTID-0011",
    recordedAt: "2026-09-12",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0012",
    patientId: "PATIENTID-0012",
    recordedAt: "2026-09-13",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0013",
    patientId: "PATIENTID-0013",
    recordedAt: "2026-09-14",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0014",
    patientId: "PATIENTID-0014",
    recordedAt: "2026-09-15",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0015",
    patientId: "PATIENTID-0015",
    recordedAt: "2026-09-16",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0016",
    patientId: "PATIENTID-0016",
    recordedAt: "2026-09-17",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0017",
    patientId: "PATIENTID-0017",
    recordedAt: "2026-09-18",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0018",
    patientId: "PATIENTID-0018",
    recordedAt: "2026-09-19",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0019",
    patientId: "PATIENTID-0019",
    recordedAt: "2026-09-20",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0020",
    patientId: "PATIENTID-0020",
    recordedAt: "2026-09-21",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0021",
    patientId: "PATIENTID-0021",
    recordedAt: "2026-09-22",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0022",
    patientId: "PATIENTID-0022",
    recordedAt: "2026-09-23",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0023",
    patientId: "PATIENTID-0023",
    recordedAt: "2026-09-24",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0024",
    patientId: "PATIENTID-0024",
    recordedAt: "2026-09-25",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0025",
    patientId: "PATIENTID-0025",
    recordedAt: "2026-09-26",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0026",
    patientId: "PATIENTID-0026",
    recordedAt: "2026-09-27",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0027",
    patientId: "PATIENTID-0027",
    recordedAt: "2026-09-28",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0028",
    patientId: "PATIENTID-0028",
    recordedAt: "2026-09-01",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0029",
    patientId: "PATIENTID-0029",
    recordedAt: "2026-09-02",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0030",
    patientId: "PATIENTID-0030",
    recordedAt: "2026-09-03",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0031",
    patientId: "PATIENTID-0031",
    recordedAt: "2026-09-04",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0032",
    patientId: "PATIENTID-0032",
    recordedAt: "2026-09-05",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0033",
    patientId: "PATIENTID-0033",
    recordedAt: "2026-09-06",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0034",
    patientId: "PATIENTID-0034",
    recordedAt: "2026-09-07",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0035",
    patientId: "PATIENTID-0035",
    recordedAt: "2026-09-08",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0036",
    patientId: "PATIENTID-0036",
    recordedAt: "2026-09-09",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0037",
    patientId: "PATIENTID-0037",
    recordedAt: "2026-09-10",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0038",
    patientId: "PATIENTID-0038",
    recordedAt: "2026-09-11",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0039",
    patientId: "PATIENTID-0039",
    recordedAt: "2026-09-12",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0040",
    patientId: "PATIENTID-0040",
    recordedAt: "2026-09-13",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0041",
    patientId: "PATIENTID-0041",
    recordedAt: "2026-09-14",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0042",
    patientId: "PATIENTID-0042",
    recordedAt: "2026-09-15",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0043",
    patientId: "PATIENTID-0043",
    recordedAt: "2026-09-16",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0044",
    patientId: "PATIENTID-0044",
    recordedAt: "2026-09-17",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0045",
    patientId: "PATIENTID-0045",
    recordedAt: "2026-09-18",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0046",
    patientId: "PATIENTID-0046",
    recordedAt: "2026-09-19",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0047",
    patientId: "PATIENTID-0047",
    recordedAt: "2026-09-20",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0048",
    patientId: "PATIENTID-0048",
    recordedAt: "2026-09-21",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0049",
    patientId: "PATIENTID-0049",
    recordedAt: "2026-09-22",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0050",
    patientId: "PATIENTID-0050",
    recordedAt: "2026-09-23",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0051",
    patientId: "PATIENTID-0051",
    recordedAt: "2026-09-24",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0052",
    patientId: "PATIENTID-0052",
    recordedAt: "2026-09-25",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0053",
    patientId: "PATIENTID-0053",
    recordedAt: "2026-09-26",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0054",
    patientId: "PATIENTID-0054",
    recordedAt: "2026-09-27",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0055",
    patientId: "PATIENTID-0055",
    recordedAt: "2026-09-28",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0056",
    patientId: "PATIENTID-0056",
    recordedAt: "2026-09-01",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0057",
    patientId: "PATIENTID-0057",
    recordedAt: "2026-09-02",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0058",
    patientId: "PATIENTID-0058",
    recordedAt: "2026-09-03",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0059",
    patientId: "PATIENTID-0059",
    recordedAt: "2026-09-04",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    vitalId: "VITALID-0060",
    patientId: "PATIENTID-0060",
    recordedAt: "2026-09-05",
    temperature: 36 + (i % 5) * 0.2,
    heartRate: 60 + (i % 70),
    systolic: 105 + (i % 55),
    diastolic: 65 + (i % 35),
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findVitalsById(records, id) {
  return records.find(record => record.vitalId === id) ?? null;
}
export function filterVitals(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchVitals(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortVitals(records, field = "vitalId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateVitals(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeVitals(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateVitals(records, id, patch = {}) {
  return records.map(record => record.vitalId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeVitals(records, id) {
  return records.filter(record => record.vitalId !== id);
}
export function upsertVitals(records, record) {
  const existing = findVitalsById(records, record.vitalId);
  return existing ? updateVitals(records, record.vitalId, record) : [...records, normalizeVitals(record)];
}
export function groupVitalsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countVitalsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupVitalsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapVitalsToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.vitalId, label: String(record[labelField] ?? record.vitalId) }));
}
export function mergeVitalsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.vitalId === record.vitalId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditVitalsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateVitalsCompleteness(record = {}) {
  const required = ["vitalId", "patientId", "recordedAt", "temperature", "heartRate"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Vitals(record = {}) {
  const score = [record.patientId, record.recordedAt].filter(Boolean).length;
  return { rule: "vitals-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Vitals(record = {}) {
  const score = [record.recordedAt, record.temperature].filter(Boolean).length;
  return { rule: "vitals-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Vitals(record = {}) {
  const score = [record.temperature, record.heartRate].filter(Boolean).length;
  return { rule: "vitals-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Vitals(record = {}) {
  const score = [record.heartRate, record.systolic].filter(Boolean).length;
  return { rule: "vitals-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Vitals(record = {}) {
  const score = [record.systolic, record.diastolic].filter(Boolean).length;
  return { rule: "vitals-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Vitals(record = {}) {
  const score = [record.diastolic, record.vitalId].filter(Boolean).length;
  return { rule: "vitals-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Vitals(record = {}) {
  const score = [record.vitalId, record.patientId].filter(Boolean).length;
  return { rule: "vitals-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Vitals(record = {}) {
  const score = [record.patientId, record.recordedAt].filter(Boolean).length;
  return { rule: "vitals-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Vitals(record = {}) {
  const score = [record.recordedAt, record.temperature].filter(Boolean).length;
  return { rule: "vitals-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Vitals(record = {}) {
  const score = [record.temperature, record.heartRate].filter(Boolean).length;
  return { rule: "vitals-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Vitals(record = {}) {
  const score = [record.heartRate, record.systolic].filter(Boolean).length;
  return { rule: "vitals-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Vitals(record = {}) {
  const score = [record.systolic, record.diastolic].filter(Boolean).length;
  return { rule: "vitals-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
