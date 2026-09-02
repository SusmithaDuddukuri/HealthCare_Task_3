/** Vaccinations domain service for VitaCare healthcare operations. */
export const VaccinationsFields = ["vaccinationId", "patientId", "vaccine", "doseNumber", "administeredAt", "providerId", "status"];
export const VaccinationsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createVaccinations(input = {}) {
  const now = new Date().toISOString();
  return {
    vaccinationId: input.vaccinationId ?? null,
    patientId: input.patientId ?? null,
    vaccine: input.vaccine ?? null,
    doseNumber: input.doseNumber ?? null,
    administeredAt: input.administeredAt ?? null,
    providerId: input.providerId ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeVaccinations(record = {}) {
  const normalized = createVaccinations(record);
  if (typeof normalized.vaccinationId === "string") normalized.vaccinationId = normalized.vaccinationId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.vaccine === "string") normalized.vaccine = normalized.vaccine.trim();
  if (typeof normalized.doseNumber === "string") normalized.doseNumber = normalized.doseNumber.trim();
  if (typeof normalized.administeredAt === "string") normalized.administeredAt = normalized.administeredAt.trim();
  if (typeof normalized.providerId === "string") normalized.providerId = normalized.providerId.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateVaccinations(record = {}) {
  const errors = {};
  if (record.vaccinationId === null || record.vaccinationId === undefined || record.vaccinationId === "") errors.vaccinationId = "vaccinationId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.vaccine === null || record.vaccine === undefined || record.vaccine === "") errors.vaccine = "vaccine is required";
  if (record.doseNumber === null || record.doseNumber === undefined || record.doseNumber === "") errors.doseNumber = "doseNumber is required";
  if (record.administeredAt === null || record.administeredAt === undefined || record.administeredAt === "") errors.administeredAt = "administeredAt is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleVaccinationsRecords = [
  {
    vaccinationId: "VACCINATIONID-0001",
    patientId: "PATIENTID-0001",
    vaccine: `vaccine-$1`,
    doseNumber: `doseNumber-$1`,
    administeredAt: "2026-09-02",
    providerId: "PROVIDERID-0001",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0002",
    patientId: "PATIENTID-0002",
    vaccine: `vaccine-$2`,
    doseNumber: `doseNumber-$2`,
    administeredAt: "2026-09-03",
    providerId: "PROVIDERID-0002",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0003",
    patientId: "PATIENTID-0003",
    vaccine: `vaccine-$3`,
    doseNumber: `doseNumber-$3`,
    administeredAt: "2026-09-04",
    providerId: "PROVIDERID-0003",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0004",
    patientId: "PATIENTID-0004",
    vaccine: `vaccine-$4`,
    doseNumber: `doseNumber-$4`,
    administeredAt: "2026-09-05",
    providerId: "PROVIDERID-0004",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0005",
    patientId: "PATIENTID-0005",
    vaccine: `vaccine-$5`,
    doseNumber: `doseNumber-$5`,
    administeredAt: "2026-09-06",
    providerId: "PROVIDERID-0005",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0006",
    patientId: "PATIENTID-0006",
    vaccine: `vaccine-$6`,
    doseNumber: `doseNumber-$6`,
    administeredAt: "2026-09-07",
    providerId: "PROVIDERID-0006",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0007",
    patientId: "PATIENTID-0007",
    vaccine: `vaccine-$7`,
    doseNumber: `doseNumber-$7`,
    administeredAt: "2026-09-08",
    providerId: "PROVIDERID-0007",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0008",
    patientId: "PATIENTID-0008",
    vaccine: `vaccine-$8`,
    doseNumber: `doseNumber-$8`,
    administeredAt: "2026-09-09",
    providerId: "PROVIDERID-0008",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0009",
    patientId: "PATIENTID-0009",
    vaccine: `vaccine-$9`,
    doseNumber: `doseNumber-$9`,
    administeredAt: "2026-09-10",
    providerId: "PROVIDERID-0009",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0010",
    patientId: "PATIENTID-0010",
    vaccine: `vaccine-$10`,
    doseNumber: `doseNumber-$10`,
    administeredAt: "2026-09-11",
    providerId: "PROVIDERID-0010",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0011",
    patientId: "PATIENTID-0011",
    vaccine: `vaccine-$11`,
    doseNumber: `doseNumber-$11`,
    administeredAt: "2026-09-12",
    providerId: "PROVIDERID-0011",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0012",
    patientId: "PATIENTID-0012",
    vaccine: `vaccine-$12`,
    doseNumber: `doseNumber-$12`,
    administeredAt: "2026-09-13",
    providerId: "PROVIDERID-0012",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0013",
    patientId: "PATIENTID-0013",
    vaccine: `vaccine-$13`,
    doseNumber: `doseNumber-$13`,
    administeredAt: "2026-09-14",
    providerId: "PROVIDERID-0013",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0014",
    patientId: "PATIENTID-0014",
    vaccine: `vaccine-$14`,
    doseNumber: `doseNumber-$14`,
    administeredAt: "2026-09-15",
    providerId: "PROVIDERID-0014",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0015",
    patientId: "PATIENTID-0015",
    vaccine: `vaccine-$15`,
    doseNumber: `doseNumber-$15`,
    administeredAt: "2026-09-16",
    providerId: "PROVIDERID-0015",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0016",
    patientId: "PATIENTID-0016",
    vaccine: `vaccine-$16`,
    doseNumber: `doseNumber-$16`,
    administeredAt: "2026-09-17",
    providerId: "PROVIDERID-0016",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0017",
    patientId: "PATIENTID-0017",
    vaccine: `vaccine-$17`,
    doseNumber: `doseNumber-$17`,
    administeredAt: "2026-09-18",
    providerId: "PROVIDERID-0017",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0018",
    patientId: "PATIENTID-0018",
    vaccine: `vaccine-$18`,
    doseNumber: `doseNumber-$18`,
    administeredAt: "2026-09-19",
    providerId: "PROVIDERID-0018",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0019",
    patientId: "PATIENTID-0019",
    vaccine: `vaccine-$19`,
    doseNumber: `doseNumber-$19`,
    administeredAt: "2026-09-20",
    providerId: "PROVIDERID-0019",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0020",
    patientId: "PATIENTID-0020",
    vaccine: `vaccine-$20`,
    doseNumber: `doseNumber-$20`,
    administeredAt: "2026-09-21",
    providerId: "PROVIDERID-0020",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0021",
    patientId: "PATIENTID-0021",
    vaccine: `vaccine-$21`,
    doseNumber: `doseNumber-$21`,
    administeredAt: "2026-09-22",
    providerId: "PROVIDERID-0021",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0022",
    patientId: "PATIENTID-0022",
    vaccine: `vaccine-$22`,
    doseNumber: `doseNumber-$22`,
    administeredAt: "2026-09-23",
    providerId: "PROVIDERID-0022",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0023",
    patientId: "PATIENTID-0023",
    vaccine: `vaccine-$23`,
    doseNumber: `doseNumber-$23`,
    administeredAt: "2026-09-24",
    providerId: "PROVIDERID-0023",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0024",
    patientId: "PATIENTID-0024",
    vaccine: `vaccine-$24`,
    doseNumber: `doseNumber-$24`,
    administeredAt: "2026-09-25",
    providerId: "PROVIDERID-0024",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0025",
    patientId: "PATIENTID-0025",
    vaccine: `vaccine-$25`,
    doseNumber: `doseNumber-$25`,
    administeredAt: "2026-09-26",
    providerId: "PROVIDERID-0025",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0026",
    patientId: "PATIENTID-0026",
    vaccine: `vaccine-$26`,
    doseNumber: `doseNumber-$26`,
    administeredAt: "2026-09-27",
    providerId: "PROVIDERID-0026",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0027",
    patientId: "PATIENTID-0027",
    vaccine: `vaccine-$27`,
    doseNumber: `doseNumber-$27`,
    administeredAt: "2026-09-28",
    providerId: "PROVIDERID-0027",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0028",
    patientId: "PATIENTID-0028",
    vaccine: `vaccine-$28`,
    doseNumber: `doseNumber-$28`,
    administeredAt: "2026-09-01",
    providerId: "PROVIDERID-0028",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0029",
    patientId: "PATIENTID-0029",
    vaccine: `vaccine-$29`,
    doseNumber: `doseNumber-$29`,
    administeredAt: "2026-09-02",
    providerId: "PROVIDERID-0029",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0030",
    patientId: "PATIENTID-0030",
    vaccine: `vaccine-$30`,
    doseNumber: `doseNumber-$30`,
    administeredAt: "2026-09-03",
    providerId: "PROVIDERID-0030",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0031",
    patientId: "PATIENTID-0031",
    vaccine: `vaccine-$31`,
    doseNumber: `doseNumber-$31`,
    administeredAt: "2026-09-04",
    providerId: "PROVIDERID-0031",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0032",
    patientId: "PATIENTID-0032",
    vaccine: `vaccine-$32`,
    doseNumber: `doseNumber-$32`,
    administeredAt: "2026-09-05",
    providerId: "PROVIDERID-0032",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0033",
    patientId: "PATIENTID-0033",
    vaccine: `vaccine-$33`,
    doseNumber: `doseNumber-$33`,
    administeredAt: "2026-09-06",
    providerId: "PROVIDERID-0033",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0034",
    patientId: "PATIENTID-0034",
    vaccine: `vaccine-$34`,
    doseNumber: `doseNumber-$34`,
    administeredAt: "2026-09-07",
    providerId: "PROVIDERID-0034",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0035",
    patientId: "PATIENTID-0035",
    vaccine: `vaccine-$35`,
    doseNumber: `doseNumber-$35`,
    administeredAt: "2026-09-08",
    providerId: "PROVIDERID-0035",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0036",
    patientId: "PATIENTID-0036",
    vaccine: `vaccine-$36`,
    doseNumber: `doseNumber-$36`,
    administeredAt: "2026-09-09",
    providerId: "PROVIDERID-0036",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0037",
    patientId: "PATIENTID-0037",
    vaccine: `vaccine-$37`,
    doseNumber: `doseNumber-$37`,
    administeredAt: "2026-09-10",
    providerId: "PROVIDERID-0037",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0038",
    patientId: "PATIENTID-0038",
    vaccine: `vaccine-$38`,
    doseNumber: `doseNumber-$38`,
    administeredAt: "2026-09-11",
    providerId: "PROVIDERID-0038",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0039",
    patientId: "PATIENTID-0039",
    vaccine: `vaccine-$39`,
    doseNumber: `doseNumber-$39`,
    administeredAt: "2026-09-12",
    providerId: "PROVIDERID-0039",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0040",
    patientId: "PATIENTID-0040",
    vaccine: `vaccine-$40`,
    doseNumber: `doseNumber-$40`,
    administeredAt: "2026-09-13",
    providerId: "PROVIDERID-0040",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0041",
    patientId: "PATIENTID-0041",
    vaccine: `vaccine-$41`,
    doseNumber: `doseNumber-$41`,
    administeredAt: "2026-09-14",
    providerId: "PROVIDERID-0041",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0042",
    patientId: "PATIENTID-0042",
    vaccine: `vaccine-$42`,
    doseNumber: `doseNumber-$42`,
    administeredAt: "2026-09-15",
    providerId: "PROVIDERID-0042",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0043",
    patientId: "PATIENTID-0043",
    vaccine: `vaccine-$43`,
    doseNumber: `doseNumber-$43`,
    administeredAt: "2026-09-16",
    providerId: "PROVIDERID-0043",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0044",
    patientId: "PATIENTID-0044",
    vaccine: `vaccine-$44`,
    doseNumber: `doseNumber-$44`,
    administeredAt: "2026-09-17",
    providerId: "PROVIDERID-0044",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0045",
    patientId: "PATIENTID-0045",
    vaccine: `vaccine-$45`,
    doseNumber: `doseNumber-$45`,
    administeredAt: "2026-09-18",
    providerId: "PROVIDERID-0045",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0046",
    patientId: "PATIENTID-0046",
    vaccine: `vaccine-$46`,
    doseNumber: `doseNumber-$46`,
    administeredAt: "2026-09-19",
    providerId: "PROVIDERID-0046",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0047",
    patientId: "PATIENTID-0047",
    vaccine: `vaccine-$47`,
    doseNumber: `doseNumber-$47`,
    administeredAt: "2026-09-20",
    providerId: "PROVIDERID-0047",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0048",
    patientId: "PATIENTID-0048",
    vaccine: `vaccine-$48`,
    doseNumber: `doseNumber-$48`,
    administeredAt: "2026-09-21",
    providerId: "PROVIDERID-0048",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0049",
    patientId: "PATIENTID-0049",
    vaccine: `vaccine-$49`,
    doseNumber: `doseNumber-$49`,
    administeredAt: "2026-09-22",
    providerId: "PROVIDERID-0049",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0050",
    patientId: "PATIENTID-0050",
    vaccine: `vaccine-$50`,
    doseNumber: `doseNumber-$50`,
    administeredAt: "2026-09-23",
    providerId: "PROVIDERID-0050",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0051",
    patientId: "PATIENTID-0051",
    vaccine: `vaccine-$51`,
    doseNumber: `doseNumber-$51`,
    administeredAt: "2026-09-24",
    providerId: "PROVIDERID-0051",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0052",
    patientId: "PATIENTID-0052",
    vaccine: `vaccine-$52`,
    doseNumber: `doseNumber-$52`,
    administeredAt: "2026-09-25",
    providerId: "PROVIDERID-0052",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0053",
    patientId: "PATIENTID-0053",
    vaccine: `vaccine-$53`,
    doseNumber: `doseNumber-$53`,
    administeredAt: "2026-09-26",
    providerId: "PROVIDERID-0053",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0054",
    patientId: "PATIENTID-0054",
    vaccine: `vaccine-$54`,
    doseNumber: `doseNumber-$54`,
    administeredAt: "2026-09-27",
    providerId: "PROVIDERID-0054",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0055",
    patientId: "PATIENTID-0055",
    vaccine: `vaccine-$55`,
    doseNumber: `doseNumber-$55`,
    administeredAt: "2026-09-28",
    providerId: "PROVIDERID-0055",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0056",
    patientId: "PATIENTID-0056",
    vaccine: `vaccine-$56`,
    doseNumber: `doseNumber-$56`,
    administeredAt: "2026-09-01",
    providerId: "PROVIDERID-0056",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0057",
    patientId: "PATIENTID-0057",
    vaccine: `vaccine-$57`,
    doseNumber: `doseNumber-$57`,
    administeredAt: "2026-09-02",
    providerId: "PROVIDERID-0057",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0058",
    patientId: "PATIENTID-0058",
    vaccine: `vaccine-$58`,
    doseNumber: `doseNumber-$58`,
    administeredAt: "2026-09-03",
    providerId: "PROVIDERID-0058",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0059",
    patientId: "PATIENTID-0059",
    vaccine: `vaccine-$59`,
    doseNumber: `doseNumber-$59`,
    administeredAt: "2026-09-04",
    providerId: "PROVIDERID-0059",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    vaccinationId: "VACCINATIONID-0060",
    patientId: "PATIENTID-0060",
    vaccine: `vaccine-$60`,
    doseNumber: `doseNumber-$60`,
    administeredAt: "2026-09-05",
    providerId: "PROVIDERID-0060",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findVaccinationsById(records, id) {
  return records.find(record => record.vaccinationId === id) ?? null;
}
export function filterVaccinations(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchVaccinations(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortVaccinations(records, field = "vaccinationId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateVaccinations(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeVaccinations(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateVaccinations(records, id, patch = {}) {
  return records.map(record => record.vaccinationId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeVaccinations(records, id) {
  return records.filter(record => record.vaccinationId !== id);
}
export function upsertVaccinations(records, record) {
  const existing = findVaccinationsById(records, record.vaccinationId);
  return existing ? updateVaccinations(records, record.vaccinationId, record) : [...records, normalizeVaccinations(record)];
}
export function groupVaccinationsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countVaccinationsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupVaccinationsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapVaccinationsToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.vaccinationId, label: String(record[labelField] ?? record.vaccinationId) }));
}
export function mergeVaccinationsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.vaccinationId === record.vaccinationId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditVaccinationsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateVaccinationsCompleteness(record = {}) {
  const required = ["vaccinationId", "patientId", "vaccine", "doseNumber", "administeredAt"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Vaccinations(record = {}) {
  const score = [record.patientId, record.vaccine].filter(Boolean).length;
  return { rule: "vaccinations-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Vaccinations(record = {}) {
  const score = [record.vaccine, record.doseNumber].filter(Boolean).length;
  return { rule: "vaccinations-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Vaccinations(record = {}) {
  const score = [record.doseNumber, record.administeredAt].filter(Boolean).length;
  return { rule: "vaccinations-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Vaccinations(record = {}) {
  const score = [record.administeredAt, record.providerId].filter(Boolean).length;
  return { rule: "vaccinations-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Vaccinations(record = {}) {
  const score = [record.providerId, record.status].filter(Boolean).length;
  return { rule: "vaccinations-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Vaccinations(record = {}) {
  const score = [record.status, record.vaccinationId].filter(Boolean).length;
  return { rule: "vaccinations-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Vaccinations(record = {}) {
  const score = [record.vaccinationId, record.patientId].filter(Boolean).length;
  return { rule: "vaccinations-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Vaccinations(record = {}) {
  const score = [record.patientId, record.vaccine].filter(Boolean).length;
  return { rule: "vaccinations-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Vaccinations(record = {}) {
  const score = [record.vaccine, record.doseNumber].filter(Boolean).length;
  return { rule: "vaccinations-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Vaccinations(record = {}) {
  const score = [record.doseNumber, record.administeredAt].filter(Boolean).length;
  return { rule: "vaccinations-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Vaccinations(record = {}) {
  const score = [record.administeredAt, record.providerId].filter(Boolean).length;
  return { rule: "vaccinations-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Vaccinations(record = {}) {
  const score = [record.providerId, record.status].filter(Boolean).length;
  return { rule: "vaccinations-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
