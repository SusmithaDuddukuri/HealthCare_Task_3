/** Prescriptions domain service for VitaCare healthcare operations. */
export const PrescriptionsFields = ["prescriptionId", "patientId", "providerId", "medicationId", "dose", "frequency", "durationDays"];
export const PrescriptionsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createPrescriptions(input = {}) {
  const now = new Date().toISOString();
  return {
    prescriptionId: input.prescriptionId ?? null,
    patientId: input.patientId ?? null,
    providerId: input.providerId ?? null,
    medicationId: input.medicationId ?? null,
    dose: input.dose ?? null,
    frequency: input.frequency ?? null,
    durationDays: input.durationDays ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizePrescriptions(record = {}) {
  const normalized = createPrescriptions(record);
  if (typeof normalized.prescriptionId === "string") normalized.prescriptionId = normalized.prescriptionId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.providerId === "string") normalized.providerId = normalized.providerId.trim();
  if (typeof normalized.medicationId === "string") normalized.medicationId = normalized.medicationId.trim();
  if (typeof normalized.dose === "string") normalized.dose = normalized.dose.trim();
  if (typeof normalized.frequency === "string") normalized.frequency = normalized.frequency.trim();
  if (typeof normalized.durationDays === "string") normalized.durationDays = normalized.durationDays.trim();
  return normalized;
}
export function validatePrescriptions(record = {}) {
  const errors = {};
  if (record.prescriptionId === null || record.prescriptionId === undefined || record.prescriptionId === "") errors.prescriptionId = "prescriptionId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.providerId === null || record.providerId === undefined || record.providerId === "") errors.providerId = "providerId is required";
  if (record.medicationId === null || record.medicationId === undefined || record.medicationId === "") errors.medicationId = "medicationId is required";
  if (record.dose === null || record.dose === undefined || record.dose === "") errors.dose = "dose is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const samplePrescriptionsRecords = [
  {
    prescriptionId: "PRESCRIPTIONID-0001",
    patientId: "PATIENTID-0001",
    providerId: "PROVIDERID-0001",
    medicationId: "MEDICATIONID-0001",
    dose: `dose-$1`,
    frequency: `frequency-$1`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0002",
    patientId: "PATIENTID-0002",
    providerId: "PROVIDERID-0002",
    medicationId: "MEDICATIONID-0002",
    dose: `dose-$2`,
    frequency: `frequency-$2`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0003",
    patientId: "PATIENTID-0003",
    providerId: "PROVIDERID-0003",
    medicationId: "MEDICATIONID-0003",
    dose: `dose-$3`,
    frequency: `frequency-$3`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0004",
    patientId: "PATIENTID-0004",
    providerId: "PROVIDERID-0004",
    medicationId: "MEDICATIONID-0004",
    dose: `dose-$4`,
    frequency: `frequency-$4`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0005",
    patientId: "PATIENTID-0005",
    providerId: "PROVIDERID-0005",
    medicationId: "MEDICATIONID-0005",
    dose: `dose-$5`,
    frequency: `frequency-$5`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0006",
    patientId: "PATIENTID-0006",
    providerId: "PROVIDERID-0006",
    medicationId: "MEDICATIONID-0006",
    dose: `dose-$6`,
    frequency: `frequency-$6`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0007",
    patientId: "PATIENTID-0007",
    providerId: "PROVIDERID-0007",
    medicationId: "MEDICATIONID-0007",
    dose: `dose-$7`,
    frequency: `frequency-$7`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0008",
    patientId: "PATIENTID-0008",
    providerId: "PROVIDERID-0008",
    medicationId: "MEDICATIONID-0008",
    dose: `dose-$8`,
    frequency: `frequency-$8`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0009",
    patientId: "PATIENTID-0009",
    providerId: "PROVIDERID-0009",
    medicationId: "MEDICATIONID-0009",
    dose: `dose-$9`,
    frequency: `frequency-$9`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0010",
    patientId: "PATIENTID-0010",
    providerId: "PROVIDERID-0010",
    medicationId: "MEDICATIONID-0010",
    dose: `dose-$10`,
    frequency: `frequency-$10`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0011",
    patientId: "PATIENTID-0011",
    providerId: "PROVIDERID-0011",
    medicationId: "MEDICATIONID-0011",
    dose: `dose-$11`,
    frequency: `frequency-$11`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0012",
    patientId: "PATIENTID-0012",
    providerId: "PROVIDERID-0012",
    medicationId: "MEDICATIONID-0012",
    dose: `dose-$12`,
    frequency: `frequency-$12`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0013",
    patientId: "PATIENTID-0013",
    providerId: "PROVIDERID-0013",
    medicationId: "MEDICATIONID-0013",
    dose: `dose-$13`,
    frequency: `frequency-$13`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0014",
    patientId: "PATIENTID-0014",
    providerId: "PROVIDERID-0014",
    medicationId: "MEDICATIONID-0014",
    dose: `dose-$14`,
    frequency: `frequency-$14`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0015",
    patientId: "PATIENTID-0015",
    providerId: "PROVIDERID-0015",
    medicationId: "MEDICATIONID-0015",
    dose: `dose-$15`,
    frequency: `frequency-$15`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0016",
    patientId: "PATIENTID-0016",
    providerId: "PROVIDERID-0016",
    medicationId: "MEDICATIONID-0016",
    dose: `dose-$16`,
    frequency: `frequency-$16`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0017",
    patientId: "PATIENTID-0017",
    providerId: "PROVIDERID-0017",
    medicationId: "MEDICATIONID-0017",
    dose: `dose-$17`,
    frequency: `frequency-$17`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0018",
    patientId: "PATIENTID-0018",
    providerId: "PROVIDERID-0018",
    medicationId: "MEDICATIONID-0018",
    dose: `dose-$18`,
    frequency: `frequency-$18`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0019",
    patientId: "PATIENTID-0019",
    providerId: "PROVIDERID-0019",
    medicationId: "MEDICATIONID-0019",
    dose: `dose-$19`,
    frequency: `frequency-$19`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0020",
    patientId: "PATIENTID-0020",
    providerId: "PROVIDERID-0020",
    medicationId: "MEDICATIONID-0020",
    dose: `dose-$20`,
    frequency: `frequency-$20`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0021",
    patientId: "PATIENTID-0021",
    providerId: "PROVIDERID-0021",
    medicationId: "MEDICATIONID-0021",
    dose: `dose-$21`,
    frequency: `frequency-$21`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0022",
    patientId: "PATIENTID-0022",
    providerId: "PROVIDERID-0022",
    medicationId: "MEDICATIONID-0022",
    dose: `dose-$22`,
    frequency: `frequency-$22`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0023",
    patientId: "PATIENTID-0023",
    providerId: "PROVIDERID-0023",
    medicationId: "MEDICATIONID-0023",
    dose: `dose-$23`,
    frequency: `frequency-$23`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0024",
    patientId: "PATIENTID-0024",
    providerId: "PROVIDERID-0024",
    medicationId: "MEDICATIONID-0024",
    dose: `dose-$24`,
    frequency: `frequency-$24`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0025",
    patientId: "PATIENTID-0025",
    providerId: "PROVIDERID-0025",
    medicationId: "MEDICATIONID-0025",
    dose: `dose-$25`,
    frequency: `frequency-$25`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0026",
    patientId: "PATIENTID-0026",
    providerId: "PROVIDERID-0026",
    medicationId: "MEDICATIONID-0026",
    dose: `dose-$26`,
    frequency: `frequency-$26`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0027",
    patientId: "PATIENTID-0027",
    providerId: "PROVIDERID-0027",
    medicationId: "MEDICATIONID-0027",
    dose: `dose-$27`,
    frequency: `frequency-$27`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0028",
    patientId: "PATIENTID-0028",
    providerId: "PROVIDERID-0028",
    medicationId: "MEDICATIONID-0028",
    dose: `dose-$28`,
    frequency: `frequency-$28`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0029",
    patientId: "PATIENTID-0029",
    providerId: "PROVIDERID-0029",
    medicationId: "MEDICATIONID-0029",
    dose: `dose-$29`,
    frequency: `frequency-$29`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0030",
    patientId: "PATIENTID-0030",
    providerId: "PROVIDERID-0030",
    medicationId: "MEDICATIONID-0030",
    dose: `dose-$30`,
    frequency: `frequency-$30`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0031",
    patientId: "PATIENTID-0031",
    providerId: "PROVIDERID-0031",
    medicationId: "MEDICATIONID-0031",
    dose: `dose-$31`,
    frequency: `frequency-$31`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0032",
    patientId: "PATIENTID-0032",
    providerId: "PROVIDERID-0032",
    medicationId: "MEDICATIONID-0032",
    dose: `dose-$32`,
    frequency: `frequency-$32`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0033",
    patientId: "PATIENTID-0033",
    providerId: "PROVIDERID-0033",
    medicationId: "MEDICATIONID-0033",
    dose: `dose-$33`,
    frequency: `frequency-$33`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0034",
    patientId: "PATIENTID-0034",
    providerId: "PROVIDERID-0034",
    medicationId: "MEDICATIONID-0034",
    dose: `dose-$34`,
    frequency: `frequency-$34`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0035",
    patientId: "PATIENTID-0035",
    providerId: "PROVIDERID-0035",
    medicationId: "MEDICATIONID-0035",
    dose: `dose-$35`,
    frequency: `frequency-$35`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0036",
    patientId: "PATIENTID-0036",
    providerId: "PROVIDERID-0036",
    medicationId: "MEDICATIONID-0036",
    dose: `dose-$36`,
    frequency: `frequency-$36`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0037",
    patientId: "PATIENTID-0037",
    providerId: "PROVIDERID-0037",
    medicationId: "MEDICATIONID-0037",
    dose: `dose-$37`,
    frequency: `frequency-$37`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0038",
    patientId: "PATIENTID-0038",
    providerId: "PROVIDERID-0038",
    medicationId: "MEDICATIONID-0038",
    dose: `dose-$38`,
    frequency: `frequency-$38`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0039",
    patientId: "PATIENTID-0039",
    providerId: "PROVIDERID-0039",
    medicationId: "MEDICATIONID-0039",
    dose: `dose-$39`,
    frequency: `frequency-$39`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0040",
    patientId: "PATIENTID-0040",
    providerId: "PROVIDERID-0040",
    medicationId: "MEDICATIONID-0040",
    dose: `dose-$40`,
    frequency: `frequency-$40`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0041",
    patientId: "PATIENTID-0041",
    providerId: "PROVIDERID-0041",
    medicationId: "MEDICATIONID-0041",
    dose: `dose-$41`,
    frequency: `frequency-$41`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0042",
    patientId: "PATIENTID-0042",
    providerId: "PROVIDERID-0042",
    medicationId: "MEDICATIONID-0042",
    dose: `dose-$42`,
    frequency: `frequency-$42`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0043",
    patientId: "PATIENTID-0043",
    providerId: "PROVIDERID-0043",
    medicationId: "MEDICATIONID-0043",
    dose: `dose-$43`,
    frequency: `frequency-$43`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0044",
    patientId: "PATIENTID-0044",
    providerId: "PROVIDERID-0044",
    medicationId: "MEDICATIONID-0044",
    dose: `dose-$44`,
    frequency: `frequency-$44`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0045",
    patientId: "PATIENTID-0045",
    providerId: "PROVIDERID-0045",
    medicationId: "MEDICATIONID-0045",
    dose: `dose-$45`,
    frequency: `frequency-$45`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0046",
    patientId: "PATIENTID-0046",
    providerId: "PROVIDERID-0046",
    medicationId: "MEDICATIONID-0046",
    dose: `dose-$46`,
    frequency: `frequency-$46`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0047",
    patientId: "PATIENTID-0047",
    providerId: "PROVIDERID-0047",
    medicationId: "MEDICATIONID-0047",
    dose: `dose-$47`,
    frequency: `frequency-$47`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0048",
    patientId: "PATIENTID-0048",
    providerId: "PROVIDERID-0048",
    medicationId: "MEDICATIONID-0048",
    dose: `dose-$48`,
    frequency: `frequency-$48`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0049",
    patientId: "PATIENTID-0049",
    providerId: "PROVIDERID-0049",
    medicationId: "MEDICATIONID-0049",
    dose: `dose-$49`,
    frequency: `frequency-$49`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0050",
    patientId: "PATIENTID-0050",
    providerId: "PROVIDERID-0050",
    medicationId: "MEDICATIONID-0050",
    dose: `dose-$50`,
    frequency: `frequency-$50`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0051",
    patientId: "PATIENTID-0051",
    providerId: "PROVIDERID-0051",
    medicationId: "MEDICATIONID-0051",
    dose: `dose-$51`,
    frequency: `frequency-$51`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0052",
    patientId: "PATIENTID-0052",
    providerId: "PROVIDERID-0052",
    medicationId: "MEDICATIONID-0052",
    dose: `dose-$52`,
    frequency: `frequency-$52`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0053",
    patientId: "PATIENTID-0053",
    providerId: "PROVIDERID-0053",
    medicationId: "MEDICATIONID-0053",
    dose: `dose-$53`,
    frequency: `frequency-$53`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0054",
    patientId: "PATIENTID-0054",
    providerId: "PROVIDERID-0054",
    medicationId: "MEDICATIONID-0054",
    dose: `dose-$54`,
    frequency: `frequency-$54`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0055",
    patientId: "PATIENTID-0055",
    providerId: "PROVIDERID-0055",
    medicationId: "MEDICATIONID-0055",
    dose: `dose-$55`,
    frequency: `frequency-$55`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0056",
    patientId: "PATIENTID-0056",
    providerId: "PROVIDERID-0056",
    medicationId: "MEDICATIONID-0056",
    dose: `dose-$56`,
    frequency: `frequency-$56`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0057",
    patientId: "PATIENTID-0057",
    providerId: "PROVIDERID-0057",
    medicationId: "MEDICATIONID-0057",
    dose: `dose-$57`,
    frequency: `frequency-$57`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0058",
    patientId: "PATIENTID-0058",
    providerId: "PROVIDERID-0058",
    medicationId: "MEDICATIONID-0058",
    dose: `dose-$58`,
    frequency: `frequency-$58`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0059",
    patientId: "PATIENTID-0059",
    providerId: "PROVIDERID-0059",
    medicationId: "MEDICATIONID-0059",
    dose: `dose-$59`,
    frequency: `frequency-$59`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    prescriptionId: "PRESCRIPTIONID-0060",
    patientId: "PATIENTID-0060",
    providerId: "PROVIDERID-0060",
    medicationId: "MEDICATIONID-0060",
    dose: `dose-$60`,
    frequency: `frequency-$60`,
    durationDays: (i % 20) + 1,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findPrescriptionsById(records, id) {
  return records.find(record => record.prescriptionId === id) ?? null;
}
export function filterPrescriptions(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchPrescriptions(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortPrescriptions(records, field = "prescriptionId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginatePrescriptions(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizePrescriptions(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updatePrescriptions(records, id, patch = {}) {
  return records.map(record => record.prescriptionId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removePrescriptions(records, id) {
  return records.filter(record => record.prescriptionId !== id);
}
export function upsertPrescriptions(records, record) {
  const existing = findPrescriptionsById(records, record.prescriptionId);
  return existing ? updatePrescriptions(records, record.prescriptionId, record) : [...records, normalizePrescriptions(record)];
}
export function groupPrescriptionsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countPrescriptionsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupPrescriptionsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapPrescriptionsToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.prescriptionId, label: String(record[labelField] ?? record.prescriptionId) }));
}
export function mergePrescriptionsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.prescriptionId === record.prescriptionId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditPrescriptionsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculatePrescriptionsCompleteness(record = {}) {
  const required = ["prescriptionId", "patientId", "providerId", "medicationId", "dose"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Prescriptions(record = {}) {
  const score = [record.patientId, record.providerId].filter(Boolean).length;
  return { rule: "prescriptions-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Prescriptions(record = {}) {
  const score = [record.providerId, record.medicationId].filter(Boolean).length;
  return { rule: "prescriptions-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Prescriptions(record = {}) {
  const score = [record.medicationId, record.dose].filter(Boolean).length;
  return { rule: "prescriptions-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Prescriptions(record = {}) {
  const score = [record.dose, record.frequency].filter(Boolean).length;
  return { rule: "prescriptions-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Prescriptions(record = {}) {
  const score = [record.frequency, record.durationDays].filter(Boolean).length;
  return { rule: "prescriptions-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Prescriptions(record = {}) {
  const score = [record.durationDays, record.prescriptionId].filter(Boolean).length;
  return { rule: "prescriptions-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Prescriptions(record = {}) {
  const score = [record.prescriptionId, record.patientId].filter(Boolean).length;
  return { rule: "prescriptions-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Prescriptions(record = {}) {
  const score = [record.patientId, record.providerId].filter(Boolean).length;
  return { rule: "prescriptions-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Prescriptions(record = {}) {
  const score = [record.providerId, record.medicationId].filter(Boolean).length;
  return { rule: "prescriptions-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Prescriptions(record = {}) {
  const score = [record.medicationId, record.dose].filter(Boolean).length;
  return { rule: "prescriptions-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Prescriptions(record = {}) {
  const score = [record.dose, record.frequency].filter(Boolean).length;
  return { rule: "prescriptions-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Prescriptions(record = {}) {
  const score = [record.frequency, record.durationDays].filter(Boolean).length;
  return { rule: "prescriptions-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
