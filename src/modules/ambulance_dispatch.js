/** AmbulanceDispatch domain service for VitaCare healthcare operations. */
export const AmbulanceDispatchFields = ["dispatchId", "caseId", "vehicleId", "crewLead", "dispatchedAt", "arrivalAt", "status"];
export const AmbulanceDispatchStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createAmbulanceDispatch(input = {}) {
  const now = new Date().toISOString();
  return {
    dispatchId: input.dispatchId ?? null,
    caseId: input.caseId ?? null,
    vehicleId: input.vehicleId ?? null,
    crewLead: input.crewLead ?? null,
    dispatchedAt: input.dispatchedAt ?? null,
    arrivalAt: input.arrivalAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeAmbulanceDispatch(record = {}) {
  const normalized = createAmbulanceDispatch(record);
  if (typeof normalized.dispatchId === "string") normalized.dispatchId = normalized.dispatchId.trim();
  if (typeof normalized.caseId === "string") normalized.caseId = normalized.caseId.trim();
  if (typeof normalized.vehicleId === "string") normalized.vehicleId = normalized.vehicleId.trim();
  if (typeof normalized.crewLead === "string") normalized.crewLead = normalized.crewLead.trim();
  if (typeof normalized.dispatchedAt === "string") normalized.dispatchedAt = normalized.dispatchedAt.trim();
  if (typeof normalized.arrivalAt === "string") normalized.arrivalAt = normalized.arrivalAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateAmbulanceDispatch(record = {}) {
  const errors = {};
  if (record.dispatchId === null || record.dispatchId === undefined || record.dispatchId === "") errors.dispatchId = "dispatchId is required";
  if (record.caseId === null || record.caseId === undefined || record.caseId === "") errors.caseId = "caseId is required";
  if (record.vehicleId === null || record.vehicleId === undefined || record.vehicleId === "") errors.vehicleId = "vehicleId is required";
  if (record.crewLead === null || record.crewLead === undefined || record.crewLead === "") errors.crewLead = "crewLead is required";
  if (record.dispatchedAt === null || record.dispatchedAt === undefined || record.dispatchedAt === "") errors.dispatchedAt = "dispatchedAt is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleAmbulanceDispatchRecords = [
  {
    dispatchId: "DISPATCHID-0001",
    caseId: "CASEID-0001",
    vehicleId: "VEHICLEID-0001",
    crewLead: `crewLead-$1`,
    dispatchedAt: "2026-09-02",
    arrivalAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0002",
    caseId: "CASEID-0002",
    vehicleId: "VEHICLEID-0002",
    crewLead: `crewLead-$2`,
    dispatchedAt: "2026-09-03",
    arrivalAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0003",
    caseId: "CASEID-0003",
    vehicleId: "VEHICLEID-0003",
    crewLead: `crewLead-$3`,
    dispatchedAt: "2026-09-04",
    arrivalAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0004",
    caseId: "CASEID-0004",
    vehicleId: "VEHICLEID-0004",
    crewLead: `crewLead-$4`,
    dispatchedAt: "2026-09-05",
    arrivalAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0005",
    caseId: "CASEID-0005",
    vehicleId: "VEHICLEID-0005",
    crewLead: `crewLead-$5`,
    dispatchedAt: "2026-09-06",
    arrivalAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0006",
    caseId: "CASEID-0006",
    vehicleId: "VEHICLEID-0006",
    crewLead: `crewLead-$6`,
    dispatchedAt: "2026-09-07",
    arrivalAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0007",
    caseId: "CASEID-0007",
    vehicleId: "VEHICLEID-0007",
    crewLead: `crewLead-$7`,
    dispatchedAt: "2026-09-08",
    arrivalAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0008",
    caseId: "CASEID-0008",
    vehicleId: "VEHICLEID-0008",
    crewLead: `crewLead-$8`,
    dispatchedAt: "2026-09-09",
    arrivalAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0009",
    caseId: "CASEID-0009",
    vehicleId: "VEHICLEID-0009",
    crewLead: `crewLead-$9`,
    dispatchedAt: "2026-09-10",
    arrivalAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0010",
    caseId: "CASEID-0010",
    vehicleId: "VEHICLEID-0010",
    crewLead: `crewLead-$10`,
    dispatchedAt: "2026-09-11",
    arrivalAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0011",
    caseId: "CASEID-0011",
    vehicleId: "VEHICLEID-0011",
    crewLead: `crewLead-$11`,
    dispatchedAt: "2026-09-12",
    arrivalAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0012",
    caseId: "CASEID-0012",
    vehicleId: "VEHICLEID-0012",
    crewLead: `crewLead-$12`,
    dispatchedAt: "2026-09-13",
    arrivalAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0013",
    caseId: "CASEID-0013",
    vehicleId: "VEHICLEID-0013",
    crewLead: `crewLead-$13`,
    dispatchedAt: "2026-09-14",
    arrivalAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0014",
    caseId: "CASEID-0014",
    vehicleId: "VEHICLEID-0014",
    crewLead: `crewLead-$14`,
    dispatchedAt: "2026-09-15",
    arrivalAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0015",
    caseId: "CASEID-0015",
    vehicleId: "VEHICLEID-0015",
    crewLead: `crewLead-$15`,
    dispatchedAt: "2026-09-16",
    arrivalAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0016",
    caseId: "CASEID-0016",
    vehicleId: "VEHICLEID-0016",
    crewLead: `crewLead-$16`,
    dispatchedAt: "2026-09-17",
    arrivalAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0017",
    caseId: "CASEID-0017",
    vehicleId: "VEHICLEID-0017",
    crewLead: `crewLead-$17`,
    dispatchedAt: "2026-09-18",
    arrivalAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0018",
    caseId: "CASEID-0018",
    vehicleId: "VEHICLEID-0018",
    crewLead: `crewLead-$18`,
    dispatchedAt: "2026-09-19",
    arrivalAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0019",
    caseId: "CASEID-0019",
    vehicleId: "VEHICLEID-0019",
    crewLead: `crewLead-$19`,
    dispatchedAt: "2026-09-20",
    arrivalAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0020",
    caseId: "CASEID-0020",
    vehicleId: "VEHICLEID-0020",
    crewLead: `crewLead-$20`,
    dispatchedAt: "2026-09-21",
    arrivalAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0021",
    caseId: "CASEID-0021",
    vehicleId: "VEHICLEID-0021",
    crewLead: `crewLead-$21`,
    dispatchedAt: "2026-09-22",
    arrivalAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0022",
    caseId: "CASEID-0022",
    vehicleId: "VEHICLEID-0022",
    crewLead: `crewLead-$22`,
    dispatchedAt: "2026-09-23",
    arrivalAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0023",
    caseId: "CASEID-0023",
    vehicleId: "VEHICLEID-0023",
    crewLead: `crewLead-$23`,
    dispatchedAt: "2026-09-24",
    arrivalAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0024",
    caseId: "CASEID-0024",
    vehicleId: "VEHICLEID-0024",
    crewLead: `crewLead-$24`,
    dispatchedAt: "2026-09-25",
    arrivalAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0025",
    caseId: "CASEID-0025",
    vehicleId: "VEHICLEID-0025",
    crewLead: `crewLead-$25`,
    dispatchedAt: "2026-09-26",
    arrivalAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0026",
    caseId: "CASEID-0026",
    vehicleId: "VEHICLEID-0026",
    crewLead: `crewLead-$26`,
    dispatchedAt: "2026-09-27",
    arrivalAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0027",
    caseId: "CASEID-0027",
    vehicleId: "VEHICLEID-0027",
    crewLead: `crewLead-$27`,
    dispatchedAt: "2026-09-28",
    arrivalAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0028",
    caseId: "CASEID-0028",
    vehicleId: "VEHICLEID-0028",
    crewLead: `crewLead-$28`,
    dispatchedAt: "2026-09-01",
    arrivalAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0029",
    caseId: "CASEID-0029",
    vehicleId: "VEHICLEID-0029",
    crewLead: `crewLead-$29`,
    dispatchedAt: "2026-09-02",
    arrivalAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0030",
    caseId: "CASEID-0030",
    vehicleId: "VEHICLEID-0030",
    crewLead: `crewLead-$30`,
    dispatchedAt: "2026-09-03",
    arrivalAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0031",
    caseId: "CASEID-0031",
    vehicleId: "VEHICLEID-0031",
    crewLead: `crewLead-$31`,
    dispatchedAt: "2026-09-04",
    arrivalAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0032",
    caseId: "CASEID-0032",
    vehicleId: "VEHICLEID-0032",
    crewLead: `crewLead-$32`,
    dispatchedAt: "2026-09-05",
    arrivalAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0033",
    caseId: "CASEID-0033",
    vehicleId: "VEHICLEID-0033",
    crewLead: `crewLead-$33`,
    dispatchedAt: "2026-09-06",
    arrivalAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0034",
    caseId: "CASEID-0034",
    vehicleId: "VEHICLEID-0034",
    crewLead: `crewLead-$34`,
    dispatchedAt: "2026-09-07",
    arrivalAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0035",
    caseId: "CASEID-0035",
    vehicleId: "VEHICLEID-0035",
    crewLead: `crewLead-$35`,
    dispatchedAt: "2026-09-08",
    arrivalAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0036",
    caseId: "CASEID-0036",
    vehicleId: "VEHICLEID-0036",
    crewLead: `crewLead-$36`,
    dispatchedAt: "2026-09-09",
    arrivalAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0037",
    caseId: "CASEID-0037",
    vehicleId: "VEHICLEID-0037",
    crewLead: `crewLead-$37`,
    dispatchedAt: "2026-09-10",
    arrivalAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0038",
    caseId: "CASEID-0038",
    vehicleId: "VEHICLEID-0038",
    crewLead: `crewLead-$38`,
    dispatchedAt: "2026-09-11",
    arrivalAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0039",
    caseId: "CASEID-0039",
    vehicleId: "VEHICLEID-0039",
    crewLead: `crewLead-$39`,
    dispatchedAt: "2026-09-12",
    arrivalAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0040",
    caseId: "CASEID-0040",
    vehicleId: "VEHICLEID-0040",
    crewLead: `crewLead-$40`,
    dispatchedAt: "2026-09-13",
    arrivalAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0041",
    caseId: "CASEID-0041",
    vehicleId: "VEHICLEID-0041",
    crewLead: `crewLead-$41`,
    dispatchedAt: "2026-09-14",
    arrivalAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0042",
    caseId: "CASEID-0042",
    vehicleId: "VEHICLEID-0042",
    crewLead: `crewLead-$42`,
    dispatchedAt: "2026-09-15",
    arrivalAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0043",
    caseId: "CASEID-0043",
    vehicleId: "VEHICLEID-0043",
    crewLead: `crewLead-$43`,
    dispatchedAt: "2026-09-16",
    arrivalAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0044",
    caseId: "CASEID-0044",
    vehicleId: "VEHICLEID-0044",
    crewLead: `crewLead-$44`,
    dispatchedAt: "2026-09-17",
    arrivalAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0045",
    caseId: "CASEID-0045",
    vehicleId: "VEHICLEID-0045",
    crewLead: `crewLead-$45`,
    dispatchedAt: "2026-09-18",
    arrivalAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0046",
    caseId: "CASEID-0046",
    vehicleId: "VEHICLEID-0046",
    crewLead: `crewLead-$46`,
    dispatchedAt: "2026-09-19",
    arrivalAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0047",
    caseId: "CASEID-0047",
    vehicleId: "VEHICLEID-0047",
    crewLead: `crewLead-$47`,
    dispatchedAt: "2026-09-20",
    arrivalAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0048",
    caseId: "CASEID-0048",
    vehicleId: "VEHICLEID-0048",
    crewLead: `crewLead-$48`,
    dispatchedAt: "2026-09-21",
    arrivalAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0049",
    caseId: "CASEID-0049",
    vehicleId: "VEHICLEID-0049",
    crewLead: `crewLead-$49`,
    dispatchedAt: "2026-09-22",
    arrivalAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0050",
    caseId: "CASEID-0050",
    vehicleId: "VEHICLEID-0050",
    crewLead: `crewLead-$50`,
    dispatchedAt: "2026-09-23",
    arrivalAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0051",
    caseId: "CASEID-0051",
    vehicleId: "VEHICLEID-0051",
    crewLead: `crewLead-$51`,
    dispatchedAt: "2026-09-24",
    arrivalAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0052",
    caseId: "CASEID-0052",
    vehicleId: "VEHICLEID-0052",
    crewLead: `crewLead-$52`,
    dispatchedAt: "2026-09-25",
    arrivalAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0053",
    caseId: "CASEID-0053",
    vehicleId: "VEHICLEID-0053",
    crewLead: `crewLead-$53`,
    dispatchedAt: "2026-09-26",
    arrivalAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0054",
    caseId: "CASEID-0054",
    vehicleId: "VEHICLEID-0054",
    crewLead: `crewLead-$54`,
    dispatchedAt: "2026-09-27",
    arrivalAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0055",
    caseId: "CASEID-0055",
    vehicleId: "VEHICLEID-0055",
    crewLead: `crewLead-$55`,
    dispatchedAt: "2026-09-28",
    arrivalAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0056",
    caseId: "CASEID-0056",
    vehicleId: "VEHICLEID-0056",
    crewLead: `crewLead-$56`,
    dispatchedAt: "2026-09-01",
    arrivalAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0057",
    caseId: "CASEID-0057",
    vehicleId: "VEHICLEID-0057",
    crewLead: `crewLead-$57`,
    dispatchedAt: "2026-09-02",
    arrivalAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0058",
    caseId: "CASEID-0058",
    vehicleId: "VEHICLEID-0058",
    crewLead: `crewLead-$58`,
    dispatchedAt: "2026-09-03",
    arrivalAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0059",
    caseId: "CASEID-0059",
    vehicleId: "VEHICLEID-0059",
    crewLead: `crewLead-$59`,
    dispatchedAt: "2026-09-04",
    arrivalAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    dispatchId: "DISPATCHID-0060",
    caseId: "CASEID-0060",
    vehicleId: "VEHICLEID-0060",
    crewLead: `crewLead-$60`,
    dispatchedAt: "2026-09-05",
    arrivalAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findAmbulanceDispatchById(records, id) {
  return records.find(record => record.dispatchId === id) ?? null;
}
export function filterAmbulanceDispatch(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchAmbulanceDispatch(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortAmbulanceDispatch(records, field = "dispatchId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateAmbulanceDispatch(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeAmbulanceDispatch(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateAmbulanceDispatch(records, id, patch = {}) {
  return records.map(record => record.dispatchId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeAmbulanceDispatch(records, id) {
  return records.filter(record => record.dispatchId !== id);
}
export function upsertAmbulanceDispatch(records, record) {
  const existing = findAmbulanceDispatchById(records, record.dispatchId);
  return existing ? updateAmbulanceDispatch(records, record.dispatchId, record) : [...records, normalizeAmbulanceDispatch(record)];
}
export function groupAmbulanceDispatchBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countAmbulanceDispatchBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupAmbulanceDispatchBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapAmbulanceDispatchToOptions(records, labelField = "caseId") {
  return records.map(record => ({ value: record.dispatchId, label: String(record[labelField] ?? record.dispatchId) }));
}
export function mergeAmbulanceDispatchLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.dispatchId === record.dispatchId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditAmbulanceDispatchChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateAmbulanceDispatchCompleteness(record = {}) {
  const required = ["dispatchId", "caseId", "vehicleId", "crewLead", "dispatchedAt"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1AmbulanceDispatch(record = {}) {
  const score = [record.caseId, record.vehicleId].filter(Boolean).length;
  return { rule: "ambulance_dispatch-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2AmbulanceDispatch(record = {}) {
  const score = [record.vehicleId, record.crewLead].filter(Boolean).length;
  return { rule: "ambulance_dispatch-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3AmbulanceDispatch(record = {}) {
  const score = [record.crewLead, record.dispatchedAt].filter(Boolean).length;
  return { rule: "ambulance_dispatch-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4AmbulanceDispatch(record = {}) {
  const score = [record.dispatchedAt, record.arrivalAt].filter(Boolean).length;
  return { rule: "ambulance_dispatch-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5AmbulanceDispatch(record = {}) {
  const score = [record.arrivalAt, record.status].filter(Boolean).length;
  return { rule: "ambulance_dispatch-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6AmbulanceDispatch(record = {}) {
  const score = [record.status, record.dispatchId].filter(Boolean).length;
  return { rule: "ambulance_dispatch-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7AmbulanceDispatch(record = {}) {
  const score = [record.dispatchId, record.caseId].filter(Boolean).length;
  return { rule: "ambulance_dispatch-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8AmbulanceDispatch(record = {}) {
  const score = [record.caseId, record.vehicleId].filter(Boolean).length;
  return { rule: "ambulance_dispatch-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9AmbulanceDispatch(record = {}) {
  const score = [record.vehicleId, record.crewLead].filter(Boolean).length;
  return { rule: "ambulance_dispatch-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10AmbulanceDispatch(record = {}) {
  const score = [record.crewLead, record.dispatchedAt].filter(Boolean).length;
  return { rule: "ambulance_dispatch-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11AmbulanceDispatch(record = {}) {
  const score = [record.dispatchedAt, record.arrivalAt].filter(Boolean).length;
  return { rule: "ambulance_dispatch-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12AmbulanceDispatch(record = {}) {
  const score = [record.arrivalAt, record.status].filter(Boolean).length;
  return { rule: "ambulance_dispatch-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
