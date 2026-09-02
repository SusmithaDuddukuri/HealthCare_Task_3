/** Referrals domain service for VitaCare healthcare operations. */
export const ReferralsFields = ["referralId", "patientId", "fromProviderId", "toProviderId", "reason", "referredAt", "status"];
export const ReferralsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createReferrals(input = {}) {
  const now = new Date().toISOString();
  return {
    referralId: input.referralId ?? null,
    patientId: input.patientId ?? null,
    fromProviderId: input.fromProviderId ?? null,
    toProviderId: input.toProviderId ?? null,
    reason: input.reason ?? null,
    referredAt: input.referredAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeReferrals(record = {}) {
  const normalized = createReferrals(record);
  if (typeof normalized.referralId === "string") normalized.referralId = normalized.referralId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.fromProviderId === "string") normalized.fromProviderId = normalized.fromProviderId.trim();
  if (typeof normalized.toProviderId === "string") normalized.toProviderId = normalized.toProviderId.trim();
  if (typeof normalized.reason === "string") normalized.reason = normalized.reason.trim();
  if (typeof normalized.referredAt === "string") normalized.referredAt = normalized.referredAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateReferrals(record = {}) {
  const errors = {};
  if (record.referralId === null || record.referralId === undefined || record.referralId === "") errors.referralId = "referralId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.fromProviderId === null || record.fromProviderId === undefined || record.fromProviderId === "") errors.fromProviderId = "fromProviderId is required";
  if (record.toProviderId === null || record.toProviderId === undefined || record.toProviderId === "") errors.toProviderId = "toProviderId is required";
  if (record.reason === null || record.reason === undefined || record.reason === "") errors.reason = "reason is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleReferralsRecords = [
  {
    referralId: "REFERRALID-0001",
    patientId: "PATIENTID-0001",
    fromProviderId: "FROMPROVIDERID-0001",
    toProviderId: "TOPROVIDERID-0001",
    reason: `reason $1`,
    referredAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0002",
    patientId: "PATIENTID-0002",
    fromProviderId: "FROMPROVIDERID-0002",
    toProviderId: "TOPROVIDERID-0002",
    reason: `reason $2`,
    referredAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0003",
    patientId: "PATIENTID-0003",
    fromProviderId: "FROMPROVIDERID-0003",
    toProviderId: "TOPROVIDERID-0003",
    reason: `reason $3`,
    referredAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0004",
    patientId: "PATIENTID-0004",
    fromProviderId: "FROMPROVIDERID-0004",
    toProviderId: "TOPROVIDERID-0004",
    reason: `reason $4`,
    referredAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0005",
    patientId: "PATIENTID-0005",
    fromProviderId: "FROMPROVIDERID-0005",
    toProviderId: "TOPROVIDERID-0005",
    reason: `reason $5`,
    referredAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0006",
    patientId: "PATIENTID-0006",
    fromProviderId: "FROMPROVIDERID-0006",
    toProviderId: "TOPROVIDERID-0006",
    reason: `reason $6`,
    referredAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0007",
    patientId: "PATIENTID-0007",
    fromProviderId: "FROMPROVIDERID-0007",
    toProviderId: "TOPROVIDERID-0007",
    reason: `reason $7`,
    referredAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0008",
    patientId: "PATIENTID-0008",
    fromProviderId: "FROMPROVIDERID-0008",
    toProviderId: "TOPROVIDERID-0008",
    reason: `reason $8`,
    referredAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0009",
    patientId: "PATIENTID-0009",
    fromProviderId: "FROMPROVIDERID-0009",
    toProviderId: "TOPROVIDERID-0009",
    reason: `reason $9`,
    referredAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0010",
    patientId: "PATIENTID-0010",
    fromProviderId: "FROMPROVIDERID-0010",
    toProviderId: "TOPROVIDERID-0010",
    reason: `reason $10`,
    referredAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0011",
    patientId: "PATIENTID-0011",
    fromProviderId: "FROMPROVIDERID-0011",
    toProviderId: "TOPROVIDERID-0011",
    reason: `reason $11`,
    referredAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0012",
    patientId: "PATIENTID-0012",
    fromProviderId: "FROMPROVIDERID-0012",
    toProviderId: "TOPROVIDERID-0012",
    reason: `reason $12`,
    referredAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0013",
    patientId: "PATIENTID-0013",
    fromProviderId: "FROMPROVIDERID-0013",
    toProviderId: "TOPROVIDERID-0013",
    reason: `reason $13`,
    referredAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0014",
    patientId: "PATIENTID-0014",
    fromProviderId: "FROMPROVIDERID-0014",
    toProviderId: "TOPROVIDERID-0014",
    reason: `reason $14`,
    referredAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0015",
    patientId: "PATIENTID-0015",
    fromProviderId: "FROMPROVIDERID-0015",
    toProviderId: "TOPROVIDERID-0015",
    reason: `reason $15`,
    referredAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0016",
    patientId: "PATIENTID-0016",
    fromProviderId: "FROMPROVIDERID-0016",
    toProviderId: "TOPROVIDERID-0016",
    reason: `reason $16`,
    referredAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0017",
    patientId: "PATIENTID-0017",
    fromProviderId: "FROMPROVIDERID-0017",
    toProviderId: "TOPROVIDERID-0017",
    reason: `reason $17`,
    referredAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0018",
    patientId: "PATIENTID-0018",
    fromProviderId: "FROMPROVIDERID-0018",
    toProviderId: "TOPROVIDERID-0018",
    reason: `reason $18`,
    referredAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0019",
    patientId: "PATIENTID-0019",
    fromProviderId: "FROMPROVIDERID-0019",
    toProviderId: "TOPROVIDERID-0019",
    reason: `reason $19`,
    referredAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0020",
    patientId: "PATIENTID-0020",
    fromProviderId: "FROMPROVIDERID-0020",
    toProviderId: "TOPROVIDERID-0020",
    reason: `reason $20`,
    referredAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0021",
    patientId: "PATIENTID-0021",
    fromProviderId: "FROMPROVIDERID-0021",
    toProviderId: "TOPROVIDERID-0021",
    reason: `reason $21`,
    referredAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0022",
    patientId: "PATIENTID-0022",
    fromProviderId: "FROMPROVIDERID-0022",
    toProviderId: "TOPROVIDERID-0022",
    reason: `reason $22`,
    referredAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0023",
    patientId: "PATIENTID-0023",
    fromProviderId: "FROMPROVIDERID-0023",
    toProviderId: "TOPROVIDERID-0023",
    reason: `reason $23`,
    referredAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0024",
    patientId: "PATIENTID-0024",
    fromProviderId: "FROMPROVIDERID-0024",
    toProviderId: "TOPROVIDERID-0024",
    reason: `reason $24`,
    referredAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0025",
    patientId: "PATIENTID-0025",
    fromProviderId: "FROMPROVIDERID-0025",
    toProviderId: "TOPROVIDERID-0025",
    reason: `reason $25`,
    referredAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0026",
    patientId: "PATIENTID-0026",
    fromProviderId: "FROMPROVIDERID-0026",
    toProviderId: "TOPROVIDERID-0026",
    reason: `reason $26`,
    referredAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0027",
    patientId: "PATIENTID-0027",
    fromProviderId: "FROMPROVIDERID-0027",
    toProviderId: "TOPROVIDERID-0027",
    reason: `reason $27`,
    referredAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0028",
    patientId: "PATIENTID-0028",
    fromProviderId: "FROMPROVIDERID-0028",
    toProviderId: "TOPROVIDERID-0028",
    reason: `reason $28`,
    referredAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0029",
    patientId: "PATIENTID-0029",
    fromProviderId: "FROMPROVIDERID-0029",
    toProviderId: "TOPROVIDERID-0029",
    reason: `reason $29`,
    referredAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0030",
    patientId: "PATIENTID-0030",
    fromProviderId: "FROMPROVIDERID-0030",
    toProviderId: "TOPROVIDERID-0030",
    reason: `reason $30`,
    referredAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0031",
    patientId: "PATIENTID-0031",
    fromProviderId: "FROMPROVIDERID-0031",
    toProviderId: "TOPROVIDERID-0031",
    reason: `reason $31`,
    referredAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0032",
    patientId: "PATIENTID-0032",
    fromProviderId: "FROMPROVIDERID-0032",
    toProviderId: "TOPROVIDERID-0032",
    reason: `reason $32`,
    referredAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0033",
    patientId: "PATIENTID-0033",
    fromProviderId: "FROMPROVIDERID-0033",
    toProviderId: "TOPROVIDERID-0033",
    reason: `reason $33`,
    referredAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0034",
    patientId: "PATIENTID-0034",
    fromProviderId: "FROMPROVIDERID-0034",
    toProviderId: "TOPROVIDERID-0034",
    reason: `reason $34`,
    referredAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0035",
    patientId: "PATIENTID-0035",
    fromProviderId: "FROMPROVIDERID-0035",
    toProviderId: "TOPROVIDERID-0035",
    reason: `reason $35`,
    referredAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0036",
    patientId: "PATIENTID-0036",
    fromProviderId: "FROMPROVIDERID-0036",
    toProviderId: "TOPROVIDERID-0036",
    reason: `reason $36`,
    referredAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0037",
    patientId: "PATIENTID-0037",
    fromProviderId: "FROMPROVIDERID-0037",
    toProviderId: "TOPROVIDERID-0037",
    reason: `reason $37`,
    referredAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0038",
    patientId: "PATIENTID-0038",
    fromProviderId: "FROMPROVIDERID-0038",
    toProviderId: "TOPROVIDERID-0038",
    reason: `reason $38`,
    referredAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0039",
    patientId: "PATIENTID-0039",
    fromProviderId: "FROMPROVIDERID-0039",
    toProviderId: "TOPROVIDERID-0039",
    reason: `reason $39`,
    referredAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0040",
    patientId: "PATIENTID-0040",
    fromProviderId: "FROMPROVIDERID-0040",
    toProviderId: "TOPROVIDERID-0040",
    reason: `reason $40`,
    referredAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0041",
    patientId: "PATIENTID-0041",
    fromProviderId: "FROMPROVIDERID-0041",
    toProviderId: "TOPROVIDERID-0041",
    reason: `reason $41`,
    referredAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0042",
    patientId: "PATIENTID-0042",
    fromProviderId: "FROMPROVIDERID-0042",
    toProviderId: "TOPROVIDERID-0042",
    reason: `reason $42`,
    referredAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0043",
    patientId: "PATIENTID-0043",
    fromProviderId: "FROMPROVIDERID-0043",
    toProviderId: "TOPROVIDERID-0043",
    reason: `reason $43`,
    referredAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0044",
    patientId: "PATIENTID-0044",
    fromProviderId: "FROMPROVIDERID-0044",
    toProviderId: "TOPROVIDERID-0044",
    reason: `reason $44`,
    referredAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0045",
    patientId: "PATIENTID-0045",
    fromProviderId: "FROMPROVIDERID-0045",
    toProviderId: "TOPROVIDERID-0045",
    reason: `reason $45`,
    referredAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0046",
    patientId: "PATIENTID-0046",
    fromProviderId: "FROMPROVIDERID-0046",
    toProviderId: "TOPROVIDERID-0046",
    reason: `reason $46`,
    referredAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0047",
    patientId: "PATIENTID-0047",
    fromProviderId: "FROMPROVIDERID-0047",
    toProviderId: "TOPROVIDERID-0047",
    reason: `reason $47`,
    referredAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0048",
    patientId: "PATIENTID-0048",
    fromProviderId: "FROMPROVIDERID-0048",
    toProviderId: "TOPROVIDERID-0048",
    reason: `reason $48`,
    referredAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0049",
    patientId: "PATIENTID-0049",
    fromProviderId: "FROMPROVIDERID-0049",
    toProviderId: "TOPROVIDERID-0049",
    reason: `reason $49`,
    referredAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0050",
    patientId: "PATIENTID-0050",
    fromProviderId: "FROMPROVIDERID-0050",
    toProviderId: "TOPROVIDERID-0050",
    reason: `reason $50`,
    referredAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0051",
    patientId: "PATIENTID-0051",
    fromProviderId: "FROMPROVIDERID-0051",
    toProviderId: "TOPROVIDERID-0051",
    reason: `reason $51`,
    referredAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0052",
    patientId: "PATIENTID-0052",
    fromProviderId: "FROMPROVIDERID-0052",
    toProviderId: "TOPROVIDERID-0052",
    reason: `reason $52`,
    referredAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0053",
    patientId: "PATIENTID-0053",
    fromProviderId: "FROMPROVIDERID-0053",
    toProviderId: "TOPROVIDERID-0053",
    reason: `reason $53`,
    referredAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0054",
    patientId: "PATIENTID-0054",
    fromProviderId: "FROMPROVIDERID-0054",
    toProviderId: "TOPROVIDERID-0054",
    reason: `reason $54`,
    referredAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0055",
    patientId: "PATIENTID-0055",
    fromProviderId: "FROMPROVIDERID-0055",
    toProviderId: "TOPROVIDERID-0055",
    reason: `reason $55`,
    referredAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0056",
    patientId: "PATIENTID-0056",
    fromProviderId: "FROMPROVIDERID-0056",
    toProviderId: "TOPROVIDERID-0056",
    reason: `reason $56`,
    referredAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0057",
    patientId: "PATIENTID-0057",
    fromProviderId: "FROMPROVIDERID-0057",
    toProviderId: "TOPROVIDERID-0057",
    reason: `reason $57`,
    referredAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0058",
    patientId: "PATIENTID-0058",
    fromProviderId: "FROMPROVIDERID-0058",
    toProviderId: "TOPROVIDERID-0058",
    reason: `reason $58`,
    referredAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0059",
    patientId: "PATIENTID-0059",
    fromProviderId: "FROMPROVIDERID-0059",
    toProviderId: "TOPROVIDERID-0059",
    reason: `reason $59`,
    referredAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    referralId: "REFERRALID-0060",
    patientId: "PATIENTID-0060",
    fromProviderId: "FROMPROVIDERID-0060",
    toProviderId: "TOPROVIDERID-0060",
    reason: `reason $60`,
    referredAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findReferralsById(records, id) {
  return records.find(record => record.referralId === id) ?? null;
}
export function filterReferrals(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchReferrals(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortReferrals(records, field = "referralId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateReferrals(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeReferrals(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateReferrals(records, id, patch = {}) {
  return records.map(record => record.referralId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeReferrals(records, id) {
  return records.filter(record => record.referralId !== id);
}
export function upsertReferrals(records, record) {
  const existing = findReferralsById(records, record.referralId);
  return existing ? updateReferrals(records, record.referralId, record) : [...records, normalizeReferrals(record)];
}
export function groupReferralsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countReferralsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupReferralsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapReferralsToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.referralId, label: String(record[labelField] ?? record.referralId) }));
}
export function mergeReferralsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.referralId === record.referralId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditReferralsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateReferralsCompleteness(record = {}) {
  const required = ["referralId", "patientId", "fromProviderId", "toProviderId", "reason"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Referrals(record = {}) {
  const score = [record.patientId, record.fromProviderId].filter(Boolean).length;
  return { rule: "referrals-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Referrals(record = {}) {
  const score = [record.fromProviderId, record.toProviderId].filter(Boolean).length;
  return { rule: "referrals-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Referrals(record = {}) {
  const score = [record.toProviderId, record.reason].filter(Boolean).length;
  return { rule: "referrals-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Referrals(record = {}) {
  const score = [record.reason, record.referredAt].filter(Boolean).length;
  return { rule: "referrals-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Referrals(record = {}) {
  const score = [record.referredAt, record.status].filter(Boolean).length;
  return { rule: "referrals-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Referrals(record = {}) {
  const score = [record.status, record.referralId].filter(Boolean).length;
  return { rule: "referrals-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Referrals(record = {}) {
  const score = [record.referralId, record.patientId].filter(Boolean).length;
  return { rule: "referrals-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Referrals(record = {}) {
  const score = [record.patientId, record.fromProviderId].filter(Boolean).length;
  return { rule: "referrals-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Referrals(record = {}) {
  const score = [record.fromProviderId, record.toProviderId].filter(Boolean).length;
  return { rule: "referrals-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Referrals(record = {}) {
  const score = [record.toProviderId, record.reason].filter(Boolean).length;
  return { rule: "referrals-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Referrals(record = {}) {
  const score = [record.reason, record.referredAt].filter(Boolean).length;
  return { rule: "referrals-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Referrals(record = {}) {
  const score = [record.referredAt, record.status].filter(Boolean).length;
  return { rule: "referrals-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
