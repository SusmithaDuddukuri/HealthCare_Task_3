/** Patients domain service for VitaCare healthcare operations. */
export const PatientsFields = ["patientId", "firstName", "lastName", "dateOfBirth", "gender", "phone", "bloodGroup"];
export const PatientsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createPatients(input = {}) {
  const now = new Date().toISOString();
  return {
    patientId: input.patientId ?? null,
    firstName: input.firstName ?? null,
    lastName: input.lastName ?? null,
    dateOfBirth: input.dateOfBirth ?? null,
    gender: input.gender ?? null,
    phone: input.phone ?? null,
    bloodGroup: input.bloodGroup ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizePatients(record = {}) {
  const normalized = createPatients(record);
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.firstName === "string") normalized.firstName = normalized.firstName.trim();
  if (typeof normalized.lastName === "string") normalized.lastName = normalized.lastName.trim();
  if (typeof normalized.dateOfBirth === "string") normalized.dateOfBirth = normalized.dateOfBirth.trim();
  if (typeof normalized.gender === "string") normalized.gender = normalized.gender.trim();
  if (typeof normalized.phone === "string") normalized.phone = normalized.phone.trim();
  if (typeof normalized.bloodGroup === "string") normalized.bloodGroup = normalized.bloodGroup.trim();
  return normalized;
}
export function validatePatients(record = {}) {
  const errors = {};
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.firstName === null || record.firstName === undefined || record.firstName === "") errors.firstName = "firstName is required";
  if (record.lastName === null || record.lastName === undefined || record.lastName === "") errors.lastName = "lastName is required";
  if (record.dateOfBirth === null || record.dateOfBirth === undefined || record.dateOfBirth === "") errors.dateOfBirth = "dateOfBirth is required";
  if (record.gender === null || record.gender === undefined || record.gender === "") errors.gender = "gender is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const samplePatientsRecords = [
  {
    patientId: "PATIENTID-0001",
    firstName: `firstName-$1`,
    lastName: `lastName-$1`,
    dateOfBirth: `dateOfBirth-$1`,
    gender: `gender-$1`,
    phone: "+91-90000-00001",
    bloodGroup: `bloodGroup-$1`,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0002",
    firstName: `firstName-$2`,
    lastName: `lastName-$2`,
    dateOfBirth: `dateOfBirth-$2`,
    gender: `gender-$2`,
    phone: "+91-90000-00002",
    bloodGroup: `bloodGroup-$2`,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0003",
    firstName: `firstName-$3`,
    lastName: `lastName-$3`,
    dateOfBirth: `dateOfBirth-$3`,
    gender: `gender-$3`,
    phone: "+91-90000-00003",
    bloodGroup: `bloodGroup-$3`,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0004",
    firstName: `firstName-$4`,
    lastName: `lastName-$4`,
    dateOfBirth: `dateOfBirth-$4`,
    gender: `gender-$4`,
    phone: "+91-90000-00004",
    bloodGroup: `bloodGroup-$4`,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0005",
    firstName: `firstName-$5`,
    lastName: `lastName-$5`,
    dateOfBirth: `dateOfBirth-$5`,
    gender: `gender-$5`,
    phone: "+91-90000-00005",
    bloodGroup: `bloodGroup-$5`,
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0006",
    firstName: `firstName-$6`,
    lastName: `lastName-$6`,
    dateOfBirth: `dateOfBirth-$6`,
    gender: `gender-$6`,
    phone: "+91-90000-00006",
    bloodGroup: `bloodGroup-$6`,
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0007",
    firstName: `firstName-$7`,
    lastName: `lastName-$7`,
    dateOfBirth: `dateOfBirth-$7`,
    gender: `gender-$7`,
    phone: "+91-90000-00007",
    bloodGroup: `bloodGroup-$7`,
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0008",
    firstName: `firstName-$8`,
    lastName: `lastName-$8`,
    dateOfBirth: `dateOfBirth-$8`,
    gender: `gender-$8`,
    phone: "+91-90000-00008",
    bloodGroup: `bloodGroup-$8`,
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0009",
    firstName: `firstName-$9`,
    lastName: `lastName-$9`,
    dateOfBirth: `dateOfBirth-$9`,
    gender: `gender-$9`,
    phone: "+91-90000-00009",
    bloodGroup: `bloodGroup-$9`,
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0010",
    firstName: `firstName-$10`,
    lastName: `lastName-$10`,
    dateOfBirth: `dateOfBirth-$10`,
    gender: `gender-$10`,
    phone: "+91-90000-00010",
    bloodGroup: `bloodGroup-$10`,
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0011",
    firstName: `firstName-$11`,
    lastName: `lastName-$11`,
    dateOfBirth: `dateOfBirth-$11`,
    gender: `gender-$11`,
    phone: "+91-90000-00011",
    bloodGroup: `bloodGroup-$11`,
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0012",
    firstName: `firstName-$12`,
    lastName: `lastName-$12`,
    dateOfBirth: `dateOfBirth-$12`,
    gender: `gender-$12`,
    phone: "+91-90000-00012",
    bloodGroup: `bloodGroup-$12`,
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0013",
    firstName: `firstName-$13`,
    lastName: `lastName-$13`,
    dateOfBirth: `dateOfBirth-$13`,
    gender: `gender-$13`,
    phone: "+91-90000-00013",
    bloodGroup: `bloodGroup-$13`,
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0014",
    firstName: `firstName-$14`,
    lastName: `lastName-$14`,
    dateOfBirth: `dateOfBirth-$14`,
    gender: `gender-$14`,
    phone: "+91-90000-00014",
    bloodGroup: `bloodGroup-$14`,
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0015",
    firstName: `firstName-$15`,
    lastName: `lastName-$15`,
    dateOfBirth: `dateOfBirth-$15`,
    gender: `gender-$15`,
    phone: "+91-90000-00015",
    bloodGroup: `bloodGroup-$15`,
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0016",
    firstName: `firstName-$16`,
    lastName: `lastName-$16`,
    dateOfBirth: `dateOfBirth-$16`,
    gender: `gender-$16`,
    phone: "+91-90000-00016",
    bloodGroup: `bloodGroup-$16`,
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0017",
    firstName: `firstName-$17`,
    lastName: `lastName-$17`,
    dateOfBirth: `dateOfBirth-$17`,
    gender: `gender-$17`,
    phone: "+91-90000-00017",
    bloodGroup: `bloodGroup-$17`,
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0018",
    firstName: `firstName-$18`,
    lastName: `lastName-$18`,
    dateOfBirth: `dateOfBirth-$18`,
    gender: `gender-$18`,
    phone: "+91-90000-00018",
    bloodGroup: `bloodGroup-$18`,
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0019",
    firstName: `firstName-$19`,
    lastName: `lastName-$19`,
    dateOfBirth: `dateOfBirth-$19`,
    gender: `gender-$19`,
    phone: "+91-90000-00019",
    bloodGroup: `bloodGroup-$19`,
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0020",
    firstName: `firstName-$20`,
    lastName: `lastName-$20`,
    dateOfBirth: `dateOfBirth-$20`,
    gender: `gender-$20`,
    phone: "+91-90000-00020",
    bloodGroup: `bloodGroup-$20`,
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0021",
    firstName: `firstName-$21`,
    lastName: `lastName-$21`,
    dateOfBirth: `dateOfBirth-$21`,
    gender: `gender-$21`,
    phone: "+91-90000-00021",
    bloodGroup: `bloodGroup-$21`,
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0022",
    firstName: `firstName-$22`,
    lastName: `lastName-$22`,
    dateOfBirth: `dateOfBirth-$22`,
    gender: `gender-$22`,
    phone: "+91-90000-00022",
    bloodGroup: `bloodGroup-$22`,
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0023",
    firstName: `firstName-$23`,
    lastName: `lastName-$23`,
    dateOfBirth: `dateOfBirth-$23`,
    gender: `gender-$23`,
    phone: "+91-90000-00023",
    bloodGroup: `bloodGroup-$23`,
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0024",
    firstName: `firstName-$24`,
    lastName: `lastName-$24`,
    dateOfBirth: `dateOfBirth-$24`,
    gender: `gender-$24`,
    phone: "+91-90000-00024",
    bloodGroup: `bloodGroup-$24`,
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0025",
    firstName: `firstName-$25`,
    lastName: `lastName-$25`,
    dateOfBirth: `dateOfBirth-$25`,
    gender: `gender-$25`,
    phone: "+91-90000-00025",
    bloodGroup: `bloodGroup-$25`,
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0026",
    firstName: `firstName-$26`,
    lastName: `lastName-$26`,
    dateOfBirth: `dateOfBirth-$26`,
    gender: `gender-$26`,
    phone: "+91-90000-00026",
    bloodGroup: `bloodGroup-$26`,
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0027",
    firstName: `firstName-$27`,
    lastName: `lastName-$27`,
    dateOfBirth: `dateOfBirth-$27`,
    gender: `gender-$27`,
    phone: "+91-90000-00027",
    bloodGroup: `bloodGroup-$27`,
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0028",
    firstName: `firstName-$28`,
    lastName: `lastName-$28`,
    dateOfBirth: `dateOfBirth-$28`,
    gender: `gender-$28`,
    phone: "+91-90000-00028",
    bloodGroup: `bloodGroup-$28`,
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0029",
    firstName: `firstName-$29`,
    lastName: `lastName-$29`,
    dateOfBirth: `dateOfBirth-$29`,
    gender: `gender-$29`,
    phone: "+91-90000-00029",
    bloodGroup: `bloodGroup-$29`,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0030",
    firstName: `firstName-$30`,
    lastName: `lastName-$30`,
    dateOfBirth: `dateOfBirth-$30`,
    gender: `gender-$30`,
    phone: "+91-90000-00030",
    bloodGroup: `bloodGroup-$30`,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0031",
    firstName: `firstName-$31`,
    lastName: `lastName-$31`,
    dateOfBirth: `dateOfBirth-$31`,
    gender: `gender-$31`,
    phone: "+91-90000-00031",
    bloodGroup: `bloodGroup-$31`,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0032",
    firstName: `firstName-$32`,
    lastName: `lastName-$32`,
    dateOfBirth: `dateOfBirth-$32`,
    gender: `gender-$32`,
    phone: "+91-90000-00032",
    bloodGroup: `bloodGroup-$32`,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0033",
    firstName: `firstName-$33`,
    lastName: `lastName-$33`,
    dateOfBirth: `dateOfBirth-$33`,
    gender: `gender-$33`,
    phone: "+91-90000-00033",
    bloodGroup: `bloodGroup-$33`,
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0034",
    firstName: `firstName-$34`,
    lastName: `lastName-$34`,
    dateOfBirth: `dateOfBirth-$34`,
    gender: `gender-$34`,
    phone: "+91-90000-00034",
    bloodGroup: `bloodGroup-$34`,
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0035",
    firstName: `firstName-$35`,
    lastName: `lastName-$35`,
    dateOfBirth: `dateOfBirth-$35`,
    gender: `gender-$35`,
    phone: "+91-90000-00035",
    bloodGroup: `bloodGroup-$35`,
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0036",
    firstName: `firstName-$36`,
    lastName: `lastName-$36`,
    dateOfBirth: `dateOfBirth-$36`,
    gender: `gender-$36`,
    phone: "+91-90000-00036",
    bloodGroup: `bloodGroup-$36`,
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0037",
    firstName: `firstName-$37`,
    lastName: `lastName-$37`,
    dateOfBirth: `dateOfBirth-$37`,
    gender: `gender-$37`,
    phone: "+91-90000-00037",
    bloodGroup: `bloodGroup-$37`,
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0038",
    firstName: `firstName-$38`,
    lastName: `lastName-$38`,
    dateOfBirth: `dateOfBirth-$38`,
    gender: `gender-$38`,
    phone: "+91-90000-00038",
    bloodGroup: `bloodGroup-$38`,
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0039",
    firstName: `firstName-$39`,
    lastName: `lastName-$39`,
    dateOfBirth: `dateOfBirth-$39`,
    gender: `gender-$39`,
    phone: "+91-90000-00039",
    bloodGroup: `bloodGroup-$39`,
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0040",
    firstName: `firstName-$40`,
    lastName: `lastName-$40`,
    dateOfBirth: `dateOfBirth-$40`,
    gender: `gender-$40`,
    phone: "+91-90000-00040",
    bloodGroup: `bloodGroup-$40`,
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0041",
    firstName: `firstName-$41`,
    lastName: `lastName-$41`,
    dateOfBirth: `dateOfBirth-$41`,
    gender: `gender-$41`,
    phone: "+91-90000-00041",
    bloodGroup: `bloodGroup-$41`,
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0042",
    firstName: `firstName-$42`,
    lastName: `lastName-$42`,
    dateOfBirth: `dateOfBirth-$42`,
    gender: `gender-$42`,
    phone: "+91-90000-00042",
    bloodGroup: `bloodGroup-$42`,
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0043",
    firstName: `firstName-$43`,
    lastName: `lastName-$43`,
    dateOfBirth: `dateOfBirth-$43`,
    gender: `gender-$43`,
    phone: "+91-90000-00043",
    bloodGroup: `bloodGroup-$43`,
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0044",
    firstName: `firstName-$44`,
    lastName: `lastName-$44`,
    dateOfBirth: `dateOfBirth-$44`,
    gender: `gender-$44`,
    phone: "+91-90000-00044",
    bloodGroup: `bloodGroup-$44`,
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0045",
    firstName: `firstName-$45`,
    lastName: `lastName-$45`,
    dateOfBirth: `dateOfBirth-$45`,
    gender: `gender-$45`,
    phone: "+91-90000-00045",
    bloodGroup: `bloodGroup-$45`,
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0046",
    firstName: `firstName-$46`,
    lastName: `lastName-$46`,
    dateOfBirth: `dateOfBirth-$46`,
    gender: `gender-$46`,
    phone: "+91-90000-00046",
    bloodGroup: `bloodGroup-$46`,
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0047",
    firstName: `firstName-$47`,
    lastName: `lastName-$47`,
    dateOfBirth: `dateOfBirth-$47`,
    gender: `gender-$47`,
    phone: "+91-90000-00047",
    bloodGroup: `bloodGroup-$47`,
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0048",
    firstName: `firstName-$48`,
    lastName: `lastName-$48`,
    dateOfBirth: `dateOfBirth-$48`,
    gender: `gender-$48`,
    phone: "+91-90000-00048",
    bloodGroup: `bloodGroup-$48`,
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0049",
    firstName: `firstName-$49`,
    lastName: `lastName-$49`,
    dateOfBirth: `dateOfBirth-$49`,
    gender: `gender-$49`,
    phone: "+91-90000-00049",
    bloodGroup: `bloodGroup-$49`,
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0050",
    firstName: `firstName-$50`,
    lastName: `lastName-$50`,
    dateOfBirth: `dateOfBirth-$50`,
    gender: `gender-$50`,
    phone: "+91-90000-00050",
    bloodGroup: `bloodGroup-$50`,
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0051",
    firstName: `firstName-$51`,
    lastName: `lastName-$51`,
    dateOfBirth: `dateOfBirth-$51`,
    gender: `gender-$51`,
    phone: "+91-90000-00051",
    bloodGroup: `bloodGroup-$51`,
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0052",
    firstName: `firstName-$52`,
    lastName: `lastName-$52`,
    dateOfBirth: `dateOfBirth-$52`,
    gender: `gender-$52`,
    phone: "+91-90000-00052",
    bloodGroup: `bloodGroup-$52`,
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0053",
    firstName: `firstName-$53`,
    lastName: `lastName-$53`,
    dateOfBirth: `dateOfBirth-$53`,
    gender: `gender-$53`,
    phone: "+91-90000-00053",
    bloodGroup: `bloodGroup-$53`,
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0054",
    firstName: `firstName-$54`,
    lastName: `lastName-$54`,
    dateOfBirth: `dateOfBirth-$54`,
    gender: `gender-$54`,
    phone: "+91-90000-00054",
    bloodGroup: `bloodGroup-$54`,
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0055",
    firstName: `firstName-$55`,
    lastName: `lastName-$55`,
    dateOfBirth: `dateOfBirth-$55`,
    gender: `gender-$55`,
    phone: "+91-90000-00055",
    bloodGroup: `bloodGroup-$55`,
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0056",
    firstName: `firstName-$56`,
    lastName: `lastName-$56`,
    dateOfBirth: `dateOfBirth-$56`,
    gender: `gender-$56`,
    phone: "+91-90000-00056",
    bloodGroup: `bloodGroup-$56`,
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0057",
    firstName: `firstName-$57`,
    lastName: `lastName-$57`,
    dateOfBirth: `dateOfBirth-$57`,
    gender: `gender-$57`,
    phone: "+91-90000-00057",
    bloodGroup: `bloodGroup-$57`,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0058",
    firstName: `firstName-$58`,
    lastName: `lastName-$58`,
    dateOfBirth: `dateOfBirth-$58`,
    gender: `gender-$58`,
    phone: "+91-90000-00058",
    bloodGroup: `bloodGroup-$58`,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0059",
    firstName: `firstName-$59`,
    lastName: `lastName-$59`,
    dateOfBirth: `dateOfBirth-$59`,
    gender: `gender-$59`,
    phone: "+91-90000-00059",
    bloodGroup: `bloodGroup-$59`,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    patientId: "PATIENTID-0060",
    firstName: `firstName-$60`,
    lastName: `lastName-$60`,
    dateOfBirth: `dateOfBirth-$60`,
    gender: `gender-$60`,
    phone: "+91-90000-00060",
    bloodGroup: `bloodGroup-$60`,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findPatientsById(records, id) {
  return records.find(record => record.patientId === id) ?? null;
}
export function filterPatients(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchPatients(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortPatients(records, field = "patientId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginatePatients(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizePatients(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updatePatients(records, id, patch = {}) {
  return records.map(record => record.patientId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removePatients(records, id) {
  return records.filter(record => record.patientId !== id);
}
export function upsertPatients(records, record) {
  const existing = findPatientsById(records, record.patientId);
  return existing ? updatePatients(records, record.patientId, record) : [...records, normalizePatients(record)];
}
export function groupPatientsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countPatientsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupPatientsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapPatientsToOptions(records, labelField = "firstName") {
  return records.map(record => ({ value: record.patientId, label: String(record[labelField] ?? record.patientId) }));
}
export function mergePatientsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.patientId === record.patientId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditPatientsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculatePatientsCompleteness(record = {}) {
  const required = ["patientId", "firstName", "lastName", "dateOfBirth", "gender"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Patients(record = {}) {
  const score = [record.firstName, record.lastName].filter(Boolean).length;
  return { rule: "patients-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Patients(record = {}) {
  const score = [record.lastName, record.dateOfBirth].filter(Boolean).length;
  return { rule: "patients-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Patients(record = {}) {
  const score = [record.dateOfBirth, record.gender].filter(Boolean).length;
  return { rule: "patients-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Patients(record = {}) {
  const score = [record.gender, record.phone].filter(Boolean).length;
  return { rule: "patients-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Patients(record = {}) {
  const score = [record.phone, record.bloodGroup].filter(Boolean).length;
  return { rule: "patients-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Patients(record = {}) {
  const score = [record.bloodGroup, record.patientId].filter(Boolean).length;
  return { rule: "patients-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Patients(record = {}) {
  const score = [record.patientId, record.firstName].filter(Boolean).length;
  return { rule: "patients-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Patients(record = {}) {
  const score = [record.firstName, record.lastName].filter(Boolean).length;
  return { rule: "patients-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Patients(record = {}) {
  const score = [record.lastName, record.dateOfBirth].filter(Boolean).length;
  return { rule: "patients-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Patients(record = {}) {
  const score = [record.dateOfBirth, record.gender].filter(Boolean).length;
  return { rule: "patients-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Patients(record = {}) {
  const score = [record.gender, record.phone].filter(Boolean).length;
  return { rule: "patients-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Patients(record = {}) {
  const score = [record.phone, record.bloodGroup].filter(Boolean).length;
  return { rule: "patients-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
