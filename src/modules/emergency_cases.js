/** EmergencyCases domain service for VitaCare healthcare operations. */
export const EmergencyCasesFields = ["caseId", "patientId", "triageLevel", "arrivalAt", "chiefComplaint", "assignedProviderId", "status"];
export const EmergencyCasesStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createEmergencyCases(input = {}) {
  const now = new Date().toISOString();
  return {
    caseId: input.caseId ?? null,
    patientId: input.patientId ?? null,
    triageLevel: input.triageLevel ?? null,
    arrivalAt: input.arrivalAt ?? null,
    chiefComplaint: input.chiefComplaint ?? null,
    assignedProviderId: input.assignedProviderId ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeEmergencyCases(record = {}) {
  const normalized = createEmergencyCases(record);
  if (typeof normalized.caseId === "string") normalized.caseId = normalized.caseId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.triageLevel === "string") normalized.triageLevel = normalized.triageLevel.trim();
  if (typeof normalized.arrivalAt === "string") normalized.arrivalAt = normalized.arrivalAt.trim();
  if (typeof normalized.chiefComplaint === "string") normalized.chiefComplaint = normalized.chiefComplaint.trim();
  if (typeof normalized.assignedProviderId === "string") normalized.assignedProviderId = normalized.assignedProviderId.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateEmergencyCases(record = {}) {
  const errors = {};
  if (record.caseId === null || record.caseId === undefined || record.caseId === "") errors.caseId = "caseId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.triageLevel === null || record.triageLevel === undefined || record.triageLevel === "") errors.triageLevel = "triageLevel is required";
  if (record.arrivalAt === null || record.arrivalAt === undefined || record.arrivalAt === "") errors.arrivalAt = "arrivalAt is required";
  if (record.chiefComplaint === null || record.chiefComplaint === undefined || record.chiefComplaint === "") errors.chiefComplaint = "chiefComplaint is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleEmergencyCasesRecords = [
  {
    caseId: "CASEID-0001",
    patientId: "PATIENTID-0001",
    triageLevel: `triageLevel-$1`,
    arrivalAt: "2026-09-02",
    chiefComplaint: `chiefComplaint-$1`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0001",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0002",
    patientId: "PATIENTID-0002",
    triageLevel: `triageLevel-$2`,
    arrivalAt: "2026-09-03",
    chiefComplaint: `chiefComplaint-$2`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0002",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0003",
    patientId: "PATIENTID-0003",
    triageLevel: `triageLevel-$3`,
    arrivalAt: "2026-09-04",
    chiefComplaint: `chiefComplaint-$3`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0003",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0004",
    patientId: "PATIENTID-0004",
    triageLevel: `triageLevel-$4`,
    arrivalAt: "2026-09-05",
    chiefComplaint: `chiefComplaint-$4`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0004",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0005",
    patientId: "PATIENTID-0005",
    triageLevel: `triageLevel-$5`,
    arrivalAt: "2026-09-06",
    chiefComplaint: `chiefComplaint-$5`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0005",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0006",
    patientId: "PATIENTID-0006",
    triageLevel: `triageLevel-$6`,
    arrivalAt: "2026-09-07",
    chiefComplaint: `chiefComplaint-$6`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0006",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0007",
    patientId: "PATIENTID-0007",
    triageLevel: `triageLevel-$7`,
    arrivalAt: "2026-09-08",
    chiefComplaint: `chiefComplaint-$7`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0007",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0008",
    patientId: "PATIENTID-0008",
    triageLevel: `triageLevel-$8`,
    arrivalAt: "2026-09-09",
    chiefComplaint: `chiefComplaint-$8`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0008",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0009",
    patientId: "PATIENTID-0009",
    triageLevel: `triageLevel-$9`,
    arrivalAt: "2026-09-10",
    chiefComplaint: `chiefComplaint-$9`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0009",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0010",
    patientId: "PATIENTID-0010",
    triageLevel: `triageLevel-$10`,
    arrivalAt: "2026-09-11",
    chiefComplaint: `chiefComplaint-$10`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0010",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0011",
    patientId: "PATIENTID-0011",
    triageLevel: `triageLevel-$11`,
    arrivalAt: "2026-09-12",
    chiefComplaint: `chiefComplaint-$11`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0011",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0012",
    patientId: "PATIENTID-0012",
    triageLevel: `triageLevel-$12`,
    arrivalAt: "2026-09-13",
    chiefComplaint: `chiefComplaint-$12`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0012",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0013",
    patientId: "PATIENTID-0013",
    triageLevel: `triageLevel-$13`,
    arrivalAt: "2026-09-14",
    chiefComplaint: `chiefComplaint-$13`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0013",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0014",
    patientId: "PATIENTID-0014",
    triageLevel: `triageLevel-$14`,
    arrivalAt: "2026-09-15",
    chiefComplaint: `chiefComplaint-$14`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0014",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0015",
    patientId: "PATIENTID-0015",
    triageLevel: `triageLevel-$15`,
    arrivalAt: "2026-09-16",
    chiefComplaint: `chiefComplaint-$15`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0015",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0016",
    patientId: "PATIENTID-0016",
    triageLevel: `triageLevel-$16`,
    arrivalAt: "2026-09-17",
    chiefComplaint: `chiefComplaint-$16`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0016",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0017",
    patientId: "PATIENTID-0017",
    triageLevel: `triageLevel-$17`,
    arrivalAt: "2026-09-18",
    chiefComplaint: `chiefComplaint-$17`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0017",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0018",
    patientId: "PATIENTID-0018",
    triageLevel: `triageLevel-$18`,
    arrivalAt: "2026-09-19",
    chiefComplaint: `chiefComplaint-$18`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0018",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0019",
    patientId: "PATIENTID-0019",
    triageLevel: `triageLevel-$19`,
    arrivalAt: "2026-09-20",
    chiefComplaint: `chiefComplaint-$19`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0019",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0020",
    patientId: "PATIENTID-0020",
    triageLevel: `triageLevel-$20`,
    arrivalAt: "2026-09-21",
    chiefComplaint: `chiefComplaint-$20`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0020",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0021",
    patientId: "PATIENTID-0021",
    triageLevel: `triageLevel-$21`,
    arrivalAt: "2026-09-22",
    chiefComplaint: `chiefComplaint-$21`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0021",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0022",
    patientId: "PATIENTID-0022",
    triageLevel: `triageLevel-$22`,
    arrivalAt: "2026-09-23",
    chiefComplaint: `chiefComplaint-$22`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0022",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0023",
    patientId: "PATIENTID-0023",
    triageLevel: `triageLevel-$23`,
    arrivalAt: "2026-09-24",
    chiefComplaint: `chiefComplaint-$23`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0023",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0024",
    patientId: "PATIENTID-0024",
    triageLevel: `triageLevel-$24`,
    arrivalAt: "2026-09-25",
    chiefComplaint: `chiefComplaint-$24`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0024",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0025",
    patientId: "PATIENTID-0025",
    triageLevel: `triageLevel-$25`,
    arrivalAt: "2026-09-26",
    chiefComplaint: `chiefComplaint-$25`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0025",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0026",
    patientId: "PATIENTID-0026",
    triageLevel: `triageLevel-$26`,
    arrivalAt: "2026-09-27",
    chiefComplaint: `chiefComplaint-$26`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0026",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0027",
    patientId: "PATIENTID-0027",
    triageLevel: `triageLevel-$27`,
    arrivalAt: "2026-09-28",
    chiefComplaint: `chiefComplaint-$27`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0027",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0028",
    patientId: "PATIENTID-0028",
    triageLevel: `triageLevel-$28`,
    arrivalAt: "2026-09-01",
    chiefComplaint: `chiefComplaint-$28`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0028",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0029",
    patientId: "PATIENTID-0029",
    triageLevel: `triageLevel-$29`,
    arrivalAt: "2026-09-02",
    chiefComplaint: `chiefComplaint-$29`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0029",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0030",
    patientId: "PATIENTID-0030",
    triageLevel: `triageLevel-$30`,
    arrivalAt: "2026-09-03",
    chiefComplaint: `chiefComplaint-$30`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0030",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0031",
    patientId: "PATIENTID-0031",
    triageLevel: `triageLevel-$31`,
    arrivalAt: "2026-09-04",
    chiefComplaint: `chiefComplaint-$31`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0031",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0032",
    patientId: "PATIENTID-0032",
    triageLevel: `triageLevel-$32`,
    arrivalAt: "2026-09-05",
    chiefComplaint: `chiefComplaint-$32`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0032",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0033",
    patientId: "PATIENTID-0033",
    triageLevel: `triageLevel-$33`,
    arrivalAt: "2026-09-06",
    chiefComplaint: `chiefComplaint-$33`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0033",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0034",
    patientId: "PATIENTID-0034",
    triageLevel: `triageLevel-$34`,
    arrivalAt: "2026-09-07",
    chiefComplaint: `chiefComplaint-$34`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0034",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0035",
    patientId: "PATIENTID-0035",
    triageLevel: `triageLevel-$35`,
    arrivalAt: "2026-09-08",
    chiefComplaint: `chiefComplaint-$35`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0035",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0036",
    patientId: "PATIENTID-0036",
    triageLevel: `triageLevel-$36`,
    arrivalAt: "2026-09-09",
    chiefComplaint: `chiefComplaint-$36`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0036",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0037",
    patientId: "PATIENTID-0037",
    triageLevel: `triageLevel-$37`,
    arrivalAt: "2026-09-10",
    chiefComplaint: `chiefComplaint-$37`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0037",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0038",
    patientId: "PATIENTID-0038",
    triageLevel: `triageLevel-$38`,
    arrivalAt: "2026-09-11",
    chiefComplaint: `chiefComplaint-$38`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0038",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0039",
    patientId: "PATIENTID-0039",
    triageLevel: `triageLevel-$39`,
    arrivalAt: "2026-09-12",
    chiefComplaint: `chiefComplaint-$39`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0039",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0040",
    patientId: "PATIENTID-0040",
    triageLevel: `triageLevel-$40`,
    arrivalAt: "2026-09-13",
    chiefComplaint: `chiefComplaint-$40`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0040",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0041",
    patientId: "PATIENTID-0041",
    triageLevel: `triageLevel-$41`,
    arrivalAt: "2026-09-14",
    chiefComplaint: `chiefComplaint-$41`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0041",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0042",
    patientId: "PATIENTID-0042",
    triageLevel: `triageLevel-$42`,
    arrivalAt: "2026-09-15",
    chiefComplaint: `chiefComplaint-$42`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0042",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0043",
    patientId: "PATIENTID-0043",
    triageLevel: `triageLevel-$43`,
    arrivalAt: "2026-09-16",
    chiefComplaint: `chiefComplaint-$43`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0043",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0044",
    patientId: "PATIENTID-0044",
    triageLevel: `triageLevel-$44`,
    arrivalAt: "2026-09-17",
    chiefComplaint: `chiefComplaint-$44`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0044",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0045",
    patientId: "PATIENTID-0045",
    triageLevel: `triageLevel-$45`,
    arrivalAt: "2026-09-18",
    chiefComplaint: `chiefComplaint-$45`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0045",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0046",
    patientId: "PATIENTID-0046",
    triageLevel: `triageLevel-$46`,
    arrivalAt: "2026-09-19",
    chiefComplaint: `chiefComplaint-$46`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0046",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0047",
    patientId: "PATIENTID-0047",
    triageLevel: `triageLevel-$47`,
    arrivalAt: "2026-09-20",
    chiefComplaint: `chiefComplaint-$47`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0047",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0048",
    patientId: "PATIENTID-0048",
    triageLevel: `triageLevel-$48`,
    arrivalAt: "2026-09-21",
    chiefComplaint: `chiefComplaint-$48`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0048",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0049",
    patientId: "PATIENTID-0049",
    triageLevel: `triageLevel-$49`,
    arrivalAt: "2026-09-22",
    chiefComplaint: `chiefComplaint-$49`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0049",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0050",
    patientId: "PATIENTID-0050",
    triageLevel: `triageLevel-$50`,
    arrivalAt: "2026-09-23",
    chiefComplaint: `chiefComplaint-$50`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0050",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0051",
    patientId: "PATIENTID-0051",
    triageLevel: `triageLevel-$51`,
    arrivalAt: "2026-09-24",
    chiefComplaint: `chiefComplaint-$51`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0051",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0052",
    patientId: "PATIENTID-0052",
    triageLevel: `triageLevel-$52`,
    arrivalAt: "2026-09-25",
    chiefComplaint: `chiefComplaint-$52`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0052",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0053",
    patientId: "PATIENTID-0053",
    triageLevel: `triageLevel-$53`,
    arrivalAt: "2026-09-26",
    chiefComplaint: `chiefComplaint-$53`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0053",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0054",
    patientId: "PATIENTID-0054",
    triageLevel: `triageLevel-$54`,
    arrivalAt: "2026-09-27",
    chiefComplaint: `chiefComplaint-$54`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0054",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0055",
    patientId: "PATIENTID-0055",
    triageLevel: `triageLevel-$55`,
    arrivalAt: "2026-09-28",
    chiefComplaint: `chiefComplaint-$55`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0055",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0056",
    patientId: "PATIENTID-0056",
    triageLevel: `triageLevel-$56`,
    arrivalAt: "2026-09-01",
    chiefComplaint: `chiefComplaint-$56`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0056",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0057",
    patientId: "PATIENTID-0057",
    triageLevel: `triageLevel-$57`,
    arrivalAt: "2026-09-02",
    chiefComplaint: `chiefComplaint-$57`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0057",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0058",
    patientId: "PATIENTID-0058",
    triageLevel: `triageLevel-$58`,
    arrivalAt: "2026-09-03",
    chiefComplaint: `chiefComplaint-$58`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0058",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0059",
    patientId: "PATIENTID-0059",
    triageLevel: `triageLevel-$59`,
    arrivalAt: "2026-09-04",
    chiefComplaint: `chiefComplaint-$59`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0059",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    caseId: "CASEID-0060",
    patientId: "PATIENTID-0060",
    triageLevel: `triageLevel-$60`,
    arrivalAt: "2026-09-05",
    chiefComplaint: `chiefComplaint-$60`,
    assignedProviderId: "ASSIGNEDPROVIDERID-0060",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findEmergencyCasesById(records, id) {
  return records.find(record => record.caseId === id) ?? null;
}
export function filterEmergencyCases(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchEmergencyCases(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortEmergencyCases(records, field = "caseId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateEmergencyCases(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeEmergencyCases(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateEmergencyCases(records, id, patch = {}) {
  return records.map(record => record.caseId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeEmergencyCases(records, id) {
  return records.filter(record => record.caseId !== id);
}
export function upsertEmergencyCases(records, record) {
  const existing = findEmergencyCasesById(records, record.caseId);
  return existing ? updateEmergencyCases(records, record.caseId, record) : [...records, normalizeEmergencyCases(record)];
}
export function groupEmergencyCasesBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countEmergencyCasesBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupEmergencyCasesBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapEmergencyCasesToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.caseId, label: String(record[labelField] ?? record.caseId) }));
}
export function mergeEmergencyCasesLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.caseId === record.caseId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditEmergencyCasesChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateEmergencyCasesCompleteness(record = {}) {
  const required = ["caseId", "patientId", "triageLevel", "arrivalAt", "chiefComplaint"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1EmergencyCases(record = {}) {
  const score = [record.patientId, record.triageLevel].filter(Boolean).length;
  return { rule: "emergency_cases-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2EmergencyCases(record = {}) {
  const score = [record.triageLevel, record.arrivalAt].filter(Boolean).length;
  return { rule: "emergency_cases-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3EmergencyCases(record = {}) {
  const score = [record.arrivalAt, record.chiefComplaint].filter(Boolean).length;
  return { rule: "emergency_cases-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4EmergencyCases(record = {}) {
  const score = [record.chiefComplaint, record.assignedProviderId].filter(Boolean).length;
  return { rule: "emergency_cases-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5EmergencyCases(record = {}) {
  const score = [record.assignedProviderId, record.status].filter(Boolean).length;
  return { rule: "emergency_cases-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6EmergencyCases(record = {}) {
  const score = [record.status, record.caseId].filter(Boolean).length;
  return { rule: "emergency_cases-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7EmergencyCases(record = {}) {
  const score = [record.caseId, record.patientId].filter(Boolean).length;
  return { rule: "emergency_cases-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8EmergencyCases(record = {}) {
  const score = [record.patientId, record.triageLevel].filter(Boolean).length;
  return { rule: "emergency_cases-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9EmergencyCases(record = {}) {
  const score = [record.triageLevel, record.arrivalAt].filter(Boolean).length;
  return { rule: "emergency_cases-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10EmergencyCases(record = {}) {
  const score = [record.arrivalAt, record.chiefComplaint].filter(Boolean).length;
  return { rule: "emergency_cases-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11EmergencyCases(record = {}) {
  const score = [record.chiefComplaint, record.assignedProviderId].filter(Boolean).length;
  return { rule: "emergency_cases-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12EmergencyCases(record = {}) {
  const score = [record.assignedProviderId, record.status].filter(Boolean).length;
  return { rule: "emergency_cases-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
