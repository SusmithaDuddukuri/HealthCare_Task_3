/** RemoteVisits domain service for VitaCare healthcare operations. */
export const RemoteVisitsFields = ["visitId", "patientId", "providerId", "roomUrl", "startedAt", "endedAt", "status"];
export const RemoteVisitsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createRemoteVisits(input = {}) {
  const now = new Date().toISOString();
  return {
    visitId: input.visitId ?? null,
    patientId: input.patientId ?? null,
    providerId: input.providerId ?? null,
    roomUrl: input.roomUrl ?? null,
    startedAt: input.startedAt ?? null,
    endedAt: input.endedAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeRemoteVisits(record = {}) {
  const normalized = createRemoteVisits(record);
  if (typeof normalized.visitId === "string") normalized.visitId = normalized.visitId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.providerId === "string") normalized.providerId = normalized.providerId.trim();
  if (typeof normalized.roomUrl === "string") normalized.roomUrl = normalized.roomUrl.trim();
  if (typeof normalized.startedAt === "string") normalized.startedAt = normalized.startedAt.trim();
  if (typeof normalized.endedAt === "string") normalized.endedAt = normalized.endedAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateRemoteVisits(record = {}) {
  const errors = {};
  if (record.visitId === null || record.visitId === undefined || record.visitId === "") errors.visitId = "visitId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.providerId === null || record.providerId === undefined || record.providerId === "") errors.providerId = "providerId is required";
  if (record.roomUrl === null || record.roomUrl === undefined || record.roomUrl === "") errors.roomUrl = "roomUrl is required";
  if (record.startedAt === null || record.startedAt === undefined || record.startedAt === "") errors.startedAt = "startedAt is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleRemoteVisitsRecords = [
  {
    visitId: "VISITID-0001",
    patientId: "PATIENTID-0001",
    providerId: "PROVIDERID-0001",
    roomUrl: `roomUrl-$1`,
    startedAt: "2026-09-02",
    endedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0002",
    patientId: "PATIENTID-0002",
    providerId: "PROVIDERID-0002",
    roomUrl: `roomUrl-$2`,
    startedAt: "2026-09-03",
    endedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0003",
    patientId: "PATIENTID-0003",
    providerId: "PROVIDERID-0003",
    roomUrl: `roomUrl-$3`,
    startedAt: "2026-09-04",
    endedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0004",
    patientId: "PATIENTID-0004",
    providerId: "PROVIDERID-0004",
    roomUrl: `roomUrl-$4`,
    startedAt: "2026-09-05",
    endedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0005",
    patientId: "PATIENTID-0005",
    providerId: "PROVIDERID-0005",
    roomUrl: `roomUrl-$5`,
    startedAt: "2026-09-06",
    endedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0006",
    patientId: "PATIENTID-0006",
    providerId: "PROVIDERID-0006",
    roomUrl: `roomUrl-$6`,
    startedAt: "2026-09-07",
    endedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0007",
    patientId: "PATIENTID-0007",
    providerId: "PROVIDERID-0007",
    roomUrl: `roomUrl-$7`,
    startedAt: "2026-09-08",
    endedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0008",
    patientId: "PATIENTID-0008",
    providerId: "PROVIDERID-0008",
    roomUrl: `roomUrl-$8`,
    startedAt: "2026-09-09",
    endedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0009",
    patientId: "PATIENTID-0009",
    providerId: "PROVIDERID-0009",
    roomUrl: `roomUrl-$9`,
    startedAt: "2026-09-10",
    endedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0010",
    patientId: "PATIENTID-0010",
    providerId: "PROVIDERID-0010",
    roomUrl: `roomUrl-$10`,
    startedAt: "2026-09-11",
    endedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0011",
    patientId: "PATIENTID-0011",
    providerId: "PROVIDERID-0011",
    roomUrl: `roomUrl-$11`,
    startedAt: "2026-09-12",
    endedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0012",
    patientId: "PATIENTID-0012",
    providerId: "PROVIDERID-0012",
    roomUrl: `roomUrl-$12`,
    startedAt: "2026-09-13",
    endedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0013",
    patientId: "PATIENTID-0013",
    providerId: "PROVIDERID-0013",
    roomUrl: `roomUrl-$13`,
    startedAt: "2026-09-14",
    endedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0014",
    patientId: "PATIENTID-0014",
    providerId: "PROVIDERID-0014",
    roomUrl: `roomUrl-$14`,
    startedAt: "2026-09-15",
    endedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0015",
    patientId: "PATIENTID-0015",
    providerId: "PROVIDERID-0015",
    roomUrl: `roomUrl-$15`,
    startedAt: "2026-09-16",
    endedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0016",
    patientId: "PATIENTID-0016",
    providerId: "PROVIDERID-0016",
    roomUrl: `roomUrl-$16`,
    startedAt: "2026-09-17",
    endedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0017",
    patientId: "PATIENTID-0017",
    providerId: "PROVIDERID-0017",
    roomUrl: `roomUrl-$17`,
    startedAt: "2026-09-18",
    endedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0018",
    patientId: "PATIENTID-0018",
    providerId: "PROVIDERID-0018",
    roomUrl: `roomUrl-$18`,
    startedAt: "2026-09-19",
    endedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0019",
    patientId: "PATIENTID-0019",
    providerId: "PROVIDERID-0019",
    roomUrl: `roomUrl-$19`,
    startedAt: "2026-09-20",
    endedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0020",
    patientId: "PATIENTID-0020",
    providerId: "PROVIDERID-0020",
    roomUrl: `roomUrl-$20`,
    startedAt: "2026-09-21",
    endedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0021",
    patientId: "PATIENTID-0021",
    providerId: "PROVIDERID-0021",
    roomUrl: `roomUrl-$21`,
    startedAt: "2026-09-22",
    endedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0022",
    patientId: "PATIENTID-0022",
    providerId: "PROVIDERID-0022",
    roomUrl: `roomUrl-$22`,
    startedAt: "2026-09-23",
    endedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0023",
    patientId: "PATIENTID-0023",
    providerId: "PROVIDERID-0023",
    roomUrl: `roomUrl-$23`,
    startedAt: "2026-09-24",
    endedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0024",
    patientId: "PATIENTID-0024",
    providerId: "PROVIDERID-0024",
    roomUrl: `roomUrl-$24`,
    startedAt: "2026-09-25",
    endedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0025",
    patientId: "PATIENTID-0025",
    providerId: "PROVIDERID-0025",
    roomUrl: `roomUrl-$25`,
    startedAt: "2026-09-26",
    endedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0026",
    patientId: "PATIENTID-0026",
    providerId: "PROVIDERID-0026",
    roomUrl: `roomUrl-$26`,
    startedAt: "2026-09-27",
    endedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0027",
    patientId: "PATIENTID-0027",
    providerId: "PROVIDERID-0027",
    roomUrl: `roomUrl-$27`,
    startedAt: "2026-09-28",
    endedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0028",
    patientId: "PATIENTID-0028",
    providerId: "PROVIDERID-0028",
    roomUrl: `roomUrl-$28`,
    startedAt: "2026-09-01",
    endedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0029",
    patientId: "PATIENTID-0029",
    providerId: "PROVIDERID-0029",
    roomUrl: `roomUrl-$29`,
    startedAt: "2026-09-02",
    endedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0030",
    patientId: "PATIENTID-0030",
    providerId: "PROVIDERID-0030",
    roomUrl: `roomUrl-$30`,
    startedAt: "2026-09-03",
    endedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0031",
    patientId: "PATIENTID-0031",
    providerId: "PROVIDERID-0031",
    roomUrl: `roomUrl-$31`,
    startedAt: "2026-09-04",
    endedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0032",
    patientId: "PATIENTID-0032",
    providerId: "PROVIDERID-0032",
    roomUrl: `roomUrl-$32`,
    startedAt: "2026-09-05",
    endedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0033",
    patientId: "PATIENTID-0033",
    providerId: "PROVIDERID-0033",
    roomUrl: `roomUrl-$33`,
    startedAt: "2026-09-06",
    endedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0034",
    patientId: "PATIENTID-0034",
    providerId: "PROVIDERID-0034",
    roomUrl: `roomUrl-$34`,
    startedAt: "2026-09-07",
    endedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0035",
    patientId: "PATIENTID-0035",
    providerId: "PROVIDERID-0035",
    roomUrl: `roomUrl-$35`,
    startedAt: "2026-09-08",
    endedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0036",
    patientId: "PATIENTID-0036",
    providerId: "PROVIDERID-0036",
    roomUrl: `roomUrl-$36`,
    startedAt: "2026-09-09",
    endedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0037",
    patientId: "PATIENTID-0037",
    providerId: "PROVIDERID-0037",
    roomUrl: `roomUrl-$37`,
    startedAt: "2026-09-10",
    endedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0038",
    patientId: "PATIENTID-0038",
    providerId: "PROVIDERID-0038",
    roomUrl: `roomUrl-$38`,
    startedAt: "2026-09-11",
    endedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0039",
    patientId: "PATIENTID-0039",
    providerId: "PROVIDERID-0039",
    roomUrl: `roomUrl-$39`,
    startedAt: "2026-09-12",
    endedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0040",
    patientId: "PATIENTID-0040",
    providerId: "PROVIDERID-0040",
    roomUrl: `roomUrl-$40`,
    startedAt: "2026-09-13",
    endedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0041",
    patientId: "PATIENTID-0041",
    providerId: "PROVIDERID-0041",
    roomUrl: `roomUrl-$41`,
    startedAt: "2026-09-14",
    endedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0042",
    patientId: "PATIENTID-0042",
    providerId: "PROVIDERID-0042",
    roomUrl: `roomUrl-$42`,
    startedAt: "2026-09-15",
    endedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0043",
    patientId: "PATIENTID-0043",
    providerId: "PROVIDERID-0043",
    roomUrl: `roomUrl-$43`,
    startedAt: "2026-09-16",
    endedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0044",
    patientId: "PATIENTID-0044",
    providerId: "PROVIDERID-0044",
    roomUrl: `roomUrl-$44`,
    startedAt: "2026-09-17",
    endedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0045",
    patientId: "PATIENTID-0045",
    providerId: "PROVIDERID-0045",
    roomUrl: `roomUrl-$45`,
    startedAt: "2026-09-18",
    endedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0046",
    patientId: "PATIENTID-0046",
    providerId: "PROVIDERID-0046",
    roomUrl: `roomUrl-$46`,
    startedAt: "2026-09-19",
    endedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0047",
    patientId: "PATIENTID-0047",
    providerId: "PROVIDERID-0047",
    roomUrl: `roomUrl-$47`,
    startedAt: "2026-09-20",
    endedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0048",
    patientId: "PATIENTID-0048",
    providerId: "PROVIDERID-0048",
    roomUrl: `roomUrl-$48`,
    startedAt: "2026-09-21",
    endedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0049",
    patientId: "PATIENTID-0049",
    providerId: "PROVIDERID-0049",
    roomUrl: `roomUrl-$49`,
    startedAt: "2026-09-22",
    endedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0050",
    patientId: "PATIENTID-0050",
    providerId: "PROVIDERID-0050",
    roomUrl: `roomUrl-$50`,
    startedAt: "2026-09-23",
    endedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0051",
    patientId: "PATIENTID-0051",
    providerId: "PROVIDERID-0051",
    roomUrl: `roomUrl-$51`,
    startedAt: "2026-09-24",
    endedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0052",
    patientId: "PATIENTID-0052",
    providerId: "PROVIDERID-0052",
    roomUrl: `roomUrl-$52`,
    startedAt: "2026-09-25",
    endedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0053",
    patientId: "PATIENTID-0053",
    providerId: "PROVIDERID-0053",
    roomUrl: `roomUrl-$53`,
    startedAt: "2026-09-26",
    endedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0054",
    patientId: "PATIENTID-0054",
    providerId: "PROVIDERID-0054",
    roomUrl: `roomUrl-$54`,
    startedAt: "2026-09-27",
    endedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0055",
    patientId: "PATIENTID-0055",
    providerId: "PROVIDERID-0055",
    roomUrl: `roomUrl-$55`,
    startedAt: "2026-09-28",
    endedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0056",
    patientId: "PATIENTID-0056",
    providerId: "PROVIDERID-0056",
    roomUrl: `roomUrl-$56`,
    startedAt: "2026-09-01",
    endedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0057",
    patientId: "PATIENTID-0057",
    providerId: "PROVIDERID-0057",
    roomUrl: `roomUrl-$57`,
    startedAt: "2026-09-02",
    endedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0058",
    patientId: "PATIENTID-0058",
    providerId: "PROVIDERID-0058",
    roomUrl: `roomUrl-$58`,
    startedAt: "2026-09-03",
    endedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0059",
    patientId: "PATIENTID-0059",
    providerId: "PROVIDERID-0059",
    roomUrl: `roomUrl-$59`,
    startedAt: "2026-09-04",
    endedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    visitId: "VISITID-0060",
    patientId: "PATIENTID-0060",
    providerId: "PROVIDERID-0060",
    roomUrl: `roomUrl-$60`,
    startedAt: "2026-09-05",
    endedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findRemoteVisitsById(records, id) {
  return records.find(record => record.visitId === id) ?? null;
}
export function filterRemoteVisits(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchRemoteVisits(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortRemoteVisits(records, field = "visitId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateRemoteVisits(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeRemoteVisits(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateRemoteVisits(records, id, patch = {}) {
  return records.map(record => record.visitId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeRemoteVisits(records, id) {
  return records.filter(record => record.visitId !== id);
}
export function upsertRemoteVisits(records, record) {
  const existing = findRemoteVisitsById(records, record.visitId);
  return existing ? updateRemoteVisits(records, record.visitId, record) : [...records, normalizeRemoteVisits(record)];
}
export function groupRemoteVisitsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countRemoteVisitsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupRemoteVisitsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapRemoteVisitsToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.visitId, label: String(record[labelField] ?? record.visitId) }));
}
export function mergeRemoteVisitsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.visitId === record.visitId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditRemoteVisitsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateRemoteVisitsCompleteness(record = {}) {
  const required = ["visitId", "patientId", "providerId", "roomUrl", "startedAt"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1RemoteVisits(record = {}) {
  const score = [record.patientId, record.providerId].filter(Boolean).length;
  return { rule: "remote_visits-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2RemoteVisits(record = {}) {
  const score = [record.providerId, record.roomUrl].filter(Boolean).length;
  return { rule: "remote_visits-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3RemoteVisits(record = {}) {
  const score = [record.roomUrl, record.startedAt].filter(Boolean).length;
  return { rule: "remote_visits-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4RemoteVisits(record = {}) {
  const score = [record.startedAt, record.endedAt].filter(Boolean).length;
  return { rule: "remote_visits-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5RemoteVisits(record = {}) {
  const score = [record.endedAt, record.status].filter(Boolean).length;
  return { rule: "remote_visits-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6RemoteVisits(record = {}) {
  const score = [record.status, record.visitId].filter(Boolean).length;
  return { rule: "remote_visits-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7RemoteVisits(record = {}) {
  const score = [record.visitId, record.patientId].filter(Boolean).length;
  return { rule: "remote_visits-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8RemoteVisits(record = {}) {
  const score = [record.patientId, record.providerId].filter(Boolean).length;
  return { rule: "remote_visits-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9RemoteVisits(record = {}) {
  const score = [record.providerId, record.roomUrl].filter(Boolean).length;
  return { rule: "remote_visits-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10RemoteVisits(record = {}) {
  const score = [record.roomUrl, record.startedAt].filter(Boolean).length;
  return { rule: "remote_visits-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11RemoteVisits(record = {}) {
  const score = [record.startedAt, record.endedAt].filter(Boolean).length;
  return { rule: "remote_visits-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12RemoteVisits(record = {}) {
  const score = [record.endedAt, record.status].filter(Boolean).length;
  return { rule: "remote_visits-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
