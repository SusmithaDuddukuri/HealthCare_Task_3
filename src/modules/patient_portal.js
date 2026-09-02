/** PatientPortal domain service for VitaCare healthcare operations. */
export const PatientPortalFields = ["portalId", "patientId", "username", "lastAccessAt", "preferences", "verifiedAt", "status"];
export const PatientPortalStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createPatientPortal(input = {}) {
  const now = new Date().toISOString();
  return {
    portalId: input.portalId ?? null,
    patientId: input.patientId ?? null,
    username: input.username ?? null,
    lastAccessAt: input.lastAccessAt ?? null,
    preferences: input.preferences ?? null,
    verifiedAt: input.verifiedAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizePatientPortal(record = {}) {
  const normalized = createPatientPortal(record);
  if (typeof normalized.portalId === "string") normalized.portalId = normalized.portalId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.username === "string") normalized.username = normalized.username.trim();
  if (typeof normalized.lastAccessAt === "string") normalized.lastAccessAt = normalized.lastAccessAt.trim();
  if (typeof normalized.preferences === "string") normalized.preferences = normalized.preferences.trim();
  if (typeof normalized.verifiedAt === "string") normalized.verifiedAt = normalized.verifiedAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validatePatientPortal(record = {}) {
  const errors = {};
  if (record.portalId === null || record.portalId === undefined || record.portalId === "") errors.portalId = "portalId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.username === null || record.username === undefined || record.username === "") errors.username = "username is required";
  if (record.lastAccessAt === null || record.lastAccessAt === undefined || record.lastAccessAt === "") errors.lastAccessAt = "lastAccessAt is required";
  if (record.preferences === null || record.preferences === undefined || record.preferences === "") errors.preferences = "preferences is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const samplePatientPortalRecords = [
  {
    portalId: "PORTALID-0001",
    patientId: "PATIENTID-0001",
    username: `username-$1`,
    lastAccessAt: "2026-09-02",
    preferences: `preferences-$1`,
    verifiedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0002",
    patientId: "PATIENTID-0002",
    username: `username-$2`,
    lastAccessAt: "2026-09-03",
    preferences: `preferences-$2`,
    verifiedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0003",
    patientId: "PATIENTID-0003",
    username: `username-$3`,
    lastAccessAt: "2026-09-04",
    preferences: `preferences-$3`,
    verifiedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0004",
    patientId: "PATIENTID-0004",
    username: `username-$4`,
    lastAccessAt: "2026-09-05",
    preferences: `preferences-$4`,
    verifiedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0005",
    patientId: "PATIENTID-0005",
    username: `username-$5`,
    lastAccessAt: "2026-09-06",
    preferences: `preferences-$5`,
    verifiedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0006",
    patientId: "PATIENTID-0006",
    username: `username-$6`,
    lastAccessAt: "2026-09-07",
    preferences: `preferences-$6`,
    verifiedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0007",
    patientId: "PATIENTID-0007",
    username: `username-$7`,
    lastAccessAt: "2026-09-08",
    preferences: `preferences-$7`,
    verifiedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0008",
    patientId: "PATIENTID-0008",
    username: `username-$8`,
    lastAccessAt: "2026-09-09",
    preferences: `preferences-$8`,
    verifiedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0009",
    patientId: "PATIENTID-0009",
    username: `username-$9`,
    lastAccessAt: "2026-09-10",
    preferences: `preferences-$9`,
    verifiedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0010",
    patientId: "PATIENTID-0010",
    username: `username-$10`,
    lastAccessAt: "2026-09-11",
    preferences: `preferences-$10`,
    verifiedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0011",
    patientId: "PATIENTID-0011",
    username: `username-$11`,
    lastAccessAt: "2026-09-12",
    preferences: `preferences-$11`,
    verifiedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0012",
    patientId: "PATIENTID-0012",
    username: `username-$12`,
    lastAccessAt: "2026-09-13",
    preferences: `preferences-$12`,
    verifiedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0013",
    patientId: "PATIENTID-0013",
    username: `username-$13`,
    lastAccessAt: "2026-09-14",
    preferences: `preferences-$13`,
    verifiedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0014",
    patientId: "PATIENTID-0014",
    username: `username-$14`,
    lastAccessAt: "2026-09-15",
    preferences: `preferences-$14`,
    verifiedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0015",
    patientId: "PATIENTID-0015",
    username: `username-$15`,
    lastAccessAt: "2026-09-16",
    preferences: `preferences-$15`,
    verifiedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0016",
    patientId: "PATIENTID-0016",
    username: `username-$16`,
    lastAccessAt: "2026-09-17",
    preferences: `preferences-$16`,
    verifiedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0017",
    patientId: "PATIENTID-0017",
    username: `username-$17`,
    lastAccessAt: "2026-09-18",
    preferences: `preferences-$17`,
    verifiedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0018",
    patientId: "PATIENTID-0018",
    username: `username-$18`,
    lastAccessAt: "2026-09-19",
    preferences: `preferences-$18`,
    verifiedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0019",
    patientId: "PATIENTID-0019",
    username: `username-$19`,
    lastAccessAt: "2026-09-20",
    preferences: `preferences-$19`,
    verifiedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0020",
    patientId: "PATIENTID-0020",
    username: `username-$20`,
    lastAccessAt: "2026-09-21",
    preferences: `preferences-$20`,
    verifiedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0021",
    patientId: "PATIENTID-0021",
    username: `username-$21`,
    lastAccessAt: "2026-09-22",
    preferences: `preferences-$21`,
    verifiedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0022",
    patientId: "PATIENTID-0022",
    username: `username-$22`,
    lastAccessAt: "2026-09-23",
    preferences: `preferences-$22`,
    verifiedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0023",
    patientId: "PATIENTID-0023",
    username: `username-$23`,
    lastAccessAt: "2026-09-24",
    preferences: `preferences-$23`,
    verifiedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0024",
    patientId: "PATIENTID-0024",
    username: `username-$24`,
    lastAccessAt: "2026-09-25",
    preferences: `preferences-$24`,
    verifiedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0025",
    patientId: "PATIENTID-0025",
    username: `username-$25`,
    lastAccessAt: "2026-09-26",
    preferences: `preferences-$25`,
    verifiedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0026",
    patientId: "PATIENTID-0026",
    username: `username-$26`,
    lastAccessAt: "2026-09-27",
    preferences: `preferences-$26`,
    verifiedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0027",
    patientId: "PATIENTID-0027",
    username: `username-$27`,
    lastAccessAt: "2026-09-28",
    preferences: `preferences-$27`,
    verifiedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0028",
    patientId: "PATIENTID-0028",
    username: `username-$28`,
    lastAccessAt: "2026-09-01",
    preferences: `preferences-$28`,
    verifiedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0029",
    patientId: "PATIENTID-0029",
    username: `username-$29`,
    lastAccessAt: "2026-09-02",
    preferences: `preferences-$29`,
    verifiedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0030",
    patientId: "PATIENTID-0030",
    username: `username-$30`,
    lastAccessAt: "2026-09-03",
    preferences: `preferences-$30`,
    verifiedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0031",
    patientId: "PATIENTID-0031",
    username: `username-$31`,
    lastAccessAt: "2026-09-04",
    preferences: `preferences-$31`,
    verifiedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0032",
    patientId: "PATIENTID-0032",
    username: `username-$32`,
    lastAccessAt: "2026-09-05",
    preferences: `preferences-$32`,
    verifiedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0033",
    patientId: "PATIENTID-0033",
    username: `username-$33`,
    lastAccessAt: "2026-09-06",
    preferences: `preferences-$33`,
    verifiedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0034",
    patientId: "PATIENTID-0034",
    username: `username-$34`,
    lastAccessAt: "2026-09-07",
    preferences: `preferences-$34`,
    verifiedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0035",
    patientId: "PATIENTID-0035",
    username: `username-$35`,
    lastAccessAt: "2026-09-08",
    preferences: `preferences-$35`,
    verifiedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0036",
    patientId: "PATIENTID-0036",
    username: `username-$36`,
    lastAccessAt: "2026-09-09",
    preferences: `preferences-$36`,
    verifiedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0037",
    patientId: "PATIENTID-0037",
    username: `username-$37`,
    lastAccessAt: "2026-09-10",
    preferences: `preferences-$37`,
    verifiedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0038",
    patientId: "PATIENTID-0038",
    username: `username-$38`,
    lastAccessAt: "2026-09-11",
    preferences: `preferences-$38`,
    verifiedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0039",
    patientId: "PATIENTID-0039",
    username: `username-$39`,
    lastAccessAt: "2026-09-12",
    preferences: `preferences-$39`,
    verifiedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0040",
    patientId: "PATIENTID-0040",
    username: `username-$40`,
    lastAccessAt: "2026-09-13",
    preferences: `preferences-$40`,
    verifiedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0041",
    patientId: "PATIENTID-0041",
    username: `username-$41`,
    lastAccessAt: "2026-09-14",
    preferences: `preferences-$41`,
    verifiedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0042",
    patientId: "PATIENTID-0042",
    username: `username-$42`,
    lastAccessAt: "2026-09-15",
    preferences: `preferences-$42`,
    verifiedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0043",
    patientId: "PATIENTID-0043",
    username: `username-$43`,
    lastAccessAt: "2026-09-16",
    preferences: `preferences-$43`,
    verifiedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0044",
    patientId: "PATIENTID-0044",
    username: `username-$44`,
    lastAccessAt: "2026-09-17",
    preferences: `preferences-$44`,
    verifiedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0045",
    patientId: "PATIENTID-0045",
    username: `username-$45`,
    lastAccessAt: "2026-09-18",
    preferences: `preferences-$45`,
    verifiedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0046",
    patientId: "PATIENTID-0046",
    username: `username-$46`,
    lastAccessAt: "2026-09-19",
    preferences: `preferences-$46`,
    verifiedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0047",
    patientId: "PATIENTID-0047",
    username: `username-$47`,
    lastAccessAt: "2026-09-20",
    preferences: `preferences-$47`,
    verifiedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0048",
    patientId: "PATIENTID-0048",
    username: `username-$48`,
    lastAccessAt: "2026-09-21",
    preferences: `preferences-$48`,
    verifiedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0049",
    patientId: "PATIENTID-0049",
    username: `username-$49`,
    lastAccessAt: "2026-09-22",
    preferences: `preferences-$49`,
    verifiedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0050",
    patientId: "PATIENTID-0050",
    username: `username-$50`,
    lastAccessAt: "2026-09-23",
    preferences: `preferences-$50`,
    verifiedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0051",
    patientId: "PATIENTID-0051",
    username: `username-$51`,
    lastAccessAt: "2026-09-24",
    preferences: `preferences-$51`,
    verifiedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0052",
    patientId: "PATIENTID-0052",
    username: `username-$52`,
    lastAccessAt: "2026-09-25",
    preferences: `preferences-$52`,
    verifiedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0053",
    patientId: "PATIENTID-0053",
    username: `username-$53`,
    lastAccessAt: "2026-09-26",
    preferences: `preferences-$53`,
    verifiedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0054",
    patientId: "PATIENTID-0054",
    username: `username-$54`,
    lastAccessAt: "2026-09-27",
    preferences: `preferences-$54`,
    verifiedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0055",
    patientId: "PATIENTID-0055",
    username: `username-$55`,
    lastAccessAt: "2026-09-28",
    preferences: `preferences-$55`,
    verifiedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0056",
    patientId: "PATIENTID-0056",
    username: `username-$56`,
    lastAccessAt: "2026-09-01",
    preferences: `preferences-$56`,
    verifiedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0057",
    patientId: "PATIENTID-0057",
    username: `username-$57`,
    lastAccessAt: "2026-09-02",
    preferences: `preferences-$57`,
    verifiedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0058",
    patientId: "PATIENTID-0058",
    username: `username-$58`,
    lastAccessAt: "2026-09-03",
    preferences: `preferences-$58`,
    verifiedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0059",
    patientId: "PATIENTID-0059",
    username: `username-$59`,
    lastAccessAt: "2026-09-04",
    preferences: `preferences-$59`,
    verifiedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    portalId: "PORTALID-0060",
    patientId: "PATIENTID-0060",
    username: `username-$60`,
    lastAccessAt: "2026-09-05",
    preferences: `preferences-$60`,
    verifiedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findPatientPortalById(records, id) {
  return records.find(record => record.portalId === id) ?? null;
}
export function filterPatientPortal(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchPatientPortal(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortPatientPortal(records, field = "portalId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginatePatientPortal(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizePatientPortal(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updatePatientPortal(records, id, patch = {}) {
  return records.map(record => record.portalId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removePatientPortal(records, id) {
  return records.filter(record => record.portalId !== id);
}
export function upsertPatientPortal(records, record) {
  const existing = findPatientPortalById(records, record.portalId);
  return existing ? updatePatientPortal(records, record.portalId, record) : [...records, normalizePatientPortal(record)];
}
export function groupPatientPortalBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countPatientPortalBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupPatientPortalBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapPatientPortalToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.portalId, label: String(record[labelField] ?? record.portalId) }));
}
export function mergePatientPortalLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.portalId === record.portalId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditPatientPortalChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculatePatientPortalCompleteness(record = {}) {
  const required = ["portalId", "patientId", "username", "lastAccessAt", "preferences"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1PatientPortal(record = {}) {
  const score = [record.patientId, record.username].filter(Boolean).length;
  return { rule: "patient_portal-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2PatientPortal(record = {}) {
  const score = [record.username, record.lastAccessAt].filter(Boolean).length;
  return { rule: "patient_portal-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3PatientPortal(record = {}) {
  const score = [record.lastAccessAt, record.preferences].filter(Boolean).length;
  return { rule: "patient_portal-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4PatientPortal(record = {}) {
  const score = [record.preferences, record.verifiedAt].filter(Boolean).length;
  return { rule: "patient_portal-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5PatientPortal(record = {}) {
  const score = [record.verifiedAt, record.status].filter(Boolean).length;
  return { rule: "patient_portal-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6PatientPortal(record = {}) {
  const score = [record.status, record.portalId].filter(Boolean).length;
  return { rule: "patient_portal-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7PatientPortal(record = {}) {
  const score = [record.portalId, record.patientId].filter(Boolean).length;
  return { rule: "patient_portal-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8PatientPortal(record = {}) {
  const score = [record.patientId, record.username].filter(Boolean).length;
  return { rule: "patient_portal-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9PatientPortal(record = {}) {
  const score = [record.username, record.lastAccessAt].filter(Boolean).length;
  return { rule: "patient_portal-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10PatientPortal(record = {}) {
  const score = [record.lastAccessAt, record.preferences].filter(Boolean).length;
  return { rule: "patient_portal-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11PatientPortal(record = {}) {
  const score = [record.preferences, record.verifiedAt].filter(Boolean).length;
  return { rule: "patient_portal-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12PatientPortal(record = {}) {
  const score = [record.verifiedAt, record.status].filter(Boolean).length;
  return { rule: "patient_portal-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
