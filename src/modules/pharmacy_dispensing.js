/** PharmacyDispensing domain service for VitaCare healthcare operations. */
export const PharmacyDispensingFields = ["dispenseId", "prescriptionId", "patientId", "quantity", "dispensedAt", "pharmacistId", "status"];
export const PharmacyDispensingStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createPharmacyDispensing(input = {}) {
  const now = new Date().toISOString();
  return {
    dispenseId: input.dispenseId ?? null,
    prescriptionId: input.prescriptionId ?? null,
    patientId: input.patientId ?? null,
    quantity: input.quantity ?? null,
    dispensedAt: input.dispensedAt ?? null,
    pharmacistId: input.pharmacistId ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizePharmacyDispensing(record = {}) {
  const normalized = createPharmacyDispensing(record);
  if (typeof normalized.dispenseId === "string") normalized.dispenseId = normalized.dispenseId.trim();
  if (typeof normalized.prescriptionId === "string") normalized.prescriptionId = normalized.prescriptionId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.quantity === "string") normalized.quantity = normalized.quantity.trim();
  if (typeof normalized.dispensedAt === "string") normalized.dispensedAt = normalized.dispensedAt.trim();
  if (typeof normalized.pharmacistId === "string") normalized.pharmacistId = normalized.pharmacistId.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validatePharmacyDispensing(record = {}) {
  const errors = {};
  if (record.dispenseId === null || record.dispenseId === undefined || record.dispenseId === "") errors.dispenseId = "dispenseId is required";
  if (record.prescriptionId === null || record.prescriptionId === undefined || record.prescriptionId === "") errors.prescriptionId = "prescriptionId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.quantity === null || record.quantity === undefined || record.quantity === "") errors.quantity = "quantity is required";
  if (record.dispensedAt === null || record.dispensedAt === undefined || record.dispensedAt === "") errors.dispensedAt = "dispensedAt is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const samplePharmacyDispensingRecords = [
  {
    dispenseId: "DISPENSEID-0001",
    prescriptionId: "PRESCRIPTIONID-0001",
    patientId: "PATIENTID-0001",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-02",
    pharmacistId: "PHARMACISTID-0001",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0002",
    prescriptionId: "PRESCRIPTIONID-0002",
    patientId: "PATIENTID-0002",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-03",
    pharmacistId: "PHARMACISTID-0002",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0003",
    prescriptionId: "PRESCRIPTIONID-0003",
    patientId: "PATIENTID-0003",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-04",
    pharmacistId: "PHARMACISTID-0003",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0004",
    prescriptionId: "PRESCRIPTIONID-0004",
    patientId: "PATIENTID-0004",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-05",
    pharmacistId: "PHARMACISTID-0004",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0005",
    prescriptionId: "PRESCRIPTIONID-0005",
    patientId: "PATIENTID-0005",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-06",
    pharmacistId: "PHARMACISTID-0005",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0006",
    prescriptionId: "PRESCRIPTIONID-0006",
    patientId: "PATIENTID-0006",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-07",
    pharmacistId: "PHARMACISTID-0006",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0007",
    prescriptionId: "PRESCRIPTIONID-0007",
    patientId: "PATIENTID-0007",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-08",
    pharmacistId: "PHARMACISTID-0007",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0008",
    prescriptionId: "PRESCRIPTIONID-0008",
    patientId: "PATIENTID-0008",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-09",
    pharmacistId: "PHARMACISTID-0008",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0009",
    prescriptionId: "PRESCRIPTIONID-0009",
    patientId: "PATIENTID-0009",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-10",
    pharmacistId: "PHARMACISTID-0009",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0010",
    prescriptionId: "PRESCRIPTIONID-0010",
    patientId: "PATIENTID-0010",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-11",
    pharmacistId: "PHARMACISTID-0010",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0011",
    prescriptionId: "PRESCRIPTIONID-0011",
    patientId: "PATIENTID-0011",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-12",
    pharmacistId: "PHARMACISTID-0011",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0012",
    prescriptionId: "PRESCRIPTIONID-0012",
    patientId: "PATIENTID-0012",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-13",
    pharmacistId: "PHARMACISTID-0012",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0013",
    prescriptionId: "PRESCRIPTIONID-0013",
    patientId: "PATIENTID-0013",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-14",
    pharmacistId: "PHARMACISTID-0013",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0014",
    prescriptionId: "PRESCRIPTIONID-0014",
    patientId: "PATIENTID-0014",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-15",
    pharmacistId: "PHARMACISTID-0014",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0015",
    prescriptionId: "PRESCRIPTIONID-0015",
    patientId: "PATIENTID-0015",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-16",
    pharmacistId: "PHARMACISTID-0015",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0016",
    prescriptionId: "PRESCRIPTIONID-0016",
    patientId: "PATIENTID-0016",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-17",
    pharmacistId: "PHARMACISTID-0016",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0017",
    prescriptionId: "PRESCRIPTIONID-0017",
    patientId: "PATIENTID-0017",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-18",
    pharmacistId: "PHARMACISTID-0017",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0018",
    prescriptionId: "PRESCRIPTIONID-0018",
    patientId: "PATIENTID-0018",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-19",
    pharmacistId: "PHARMACISTID-0018",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0019",
    prescriptionId: "PRESCRIPTIONID-0019",
    patientId: "PATIENTID-0019",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-20",
    pharmacistId: "PHARMACISTID-0019",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0020",
    prescriptionId: "PRESCRIPTIONID-0020",
    patientId: "PATIENTID-0020",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-21",
    pharmacistId: "PHARMACISTID-0020",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0021",
    prescriptionId: "PRESCRIPTIONID-0021",
    patientId: "PATIENTID-0021",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-22",
    pharmacistId: "PHARMACISTID-0021",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0022",
    prescriptionId: "PRESCRIPTIONID-0022",
    patientId: "PATIENTID-0022",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-23",
    pharmacistId: "PHARMACISTID-0022",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0023",
    prescriptionId: "PRESCRIPTIONID-0023",
    patientId: "PATIENTID-0023",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-24",
    pharmacistId: "PHARMACISTID-0023",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0024",
    prescriptionId: "PRESCRIPTIONID-0024",
    patientId: "PATIENTID-0024",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-25",
    pharmacistId: "PHARMACISTID-0024",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0025",
    prescriptionId: "PRESCRIPTIONID-0025",
    patientId: "PATIENTID-0025",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-26",
    pharmacistId: "PHARMACISTID-0025",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0026",
    prescriptionId: "PRESCRIPTIONID-0026",
    patientId: "PATIENTID-0026",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-27",
    pharmacistId: "PHARMACISTID-0026",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0027",
    prescriptionId: "PRESCRIPTIONID-0027",
    patientId: "PATIENTID-0027",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-28",
    pharmacistId: "PHARMACISTID-0027",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0028",
    prescriptionId: "PRESCRIPTIONID-0028",
    patientId: "PATIENTID-0028",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-01",
    pharmacistId: "PHARMACISTID-0028",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0029",
    prescriptionId: "PRESCRIPTIONID-0029",
    patientId: "PATIENTID-0029",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-02",
    pharmacistId: "PHARMACISTID-0029",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0030",
    prescriptionId: "PRESCRIPTIONID-0030",
    patientId: "PATIENTID-0030",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-03",
    pharmacistId: "PHARMACISTID-0030",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0031",
    prescriptionId: "PRESCRIPTIONID-0031",
    patientId: "PATIENTID-0031",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-04",
    pharmacistId: "PHARMACISTID-0031",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0032",
    prescriptionId: "PRESCRIPTIONID-0032",
    patientId: "PATIENTID-0032",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-05",
    pharmacistId: "PHARMACISTID-0032",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0033",
    prescriptionId: "PRESCRIPTIONID-0033",
    patientId: "PATIENTID-0033",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-06",
    pharmacistId: "PHARMACISTID-0033",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0034",
    prescriptionId: "PRESCRIPTIONID-0034",
    patientId: "PATIENTID-0034",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-07",
    pharmacistId: "PHARMACISTID-0034",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0035",
    prescriptionId: "PRESCRIPTIONID-0035",
    patientId: "PATIENTID-0035",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-08",
    pharmacistId: "PHARMACISTID-0035",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0036",
    prescriptionId: "PRESCRIPTIONID-0036",
    patientId: "PATIENTID-0036",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-09",
    pharmacistId: "PHARMACISTID-0036",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0037",
    prescriptionId: "PRESCRIPTIONID-0037",
    patientId: "PATIENTID-0037",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-10",
    pharmacistId: "PHARMACISTID-0037",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0038",
    prescriptionId: "PRESCRIPTIONID-0038",
    patientId: "PATIENTID-0038",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-11",
    pharmacistId: "PHARMACISTID-0038",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0039",
    prescriptionId: "PRESCRIPTIONID-0039",
    patientId: "PATIENTID-0039",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-12",
    pharmacistId: "PHARMACISTID-0039",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0040",
    prescriptionId: "PRESCRIPTIONID-0040",
    patientId: "PATIENTID-0040",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-13",
    pharmacistId: "PHARMACISTID-0040",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0041",
    prescriptionId: "PRESCRIPTIONID-0041",
    patientId: "PATIENTID-0041",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-14",
    pharmacistId: "PHARMACISTID-0041",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0042",
    prescriptionId: "PRESCRIPTIONID-0042",
    patientId: "PATIENTID-0042",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-15",
    pharmacistId: "PHARMACISTID-0042",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0043",
    prescriptionId: "PRESCRIPTIONID-0043",
    patientId: "PATIENTID-0043",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-16",
    pharmacistId: "PHARMACISTID-0043",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0044",
    prescriptionId: "PRESCRIPTIONID-0044",
    patientId: "PATIENTID-0044",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-17",
    pharmacistId: "PHARMACISTID-0044",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0045",
    prescriptionId: "PRESCRIPTIONID-0045",
    patientId: "PATIENTID-0045",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-18",
    pharmacistId: "PHARMACISTID-0045",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0046",
    prescriptionId: "PRESCRIPTIONID-0046",
    patientId: "PATIENTID-0046",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-19",
    pharmacistId: "PHARMACISTID-0046",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0047",
    prescriptionId: "PRESCRIPTIONID-0047",
    patientId: "PATIENTID-0047",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-20",
    pharmacistId: "PHARMACISTID-0047",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0048",
    prescriptionId: "PRESCRIPTIONID-0048",
    patientId: "PATIENTID-0048",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-21",
    pharmacistId: "PHARMACISTID-0048",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0049",
    prescriptionId: "PRESCRIPTIONID-0049",
    patientId: "PATIENTID-0049",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-22",
    pharmacistId: "PHARMACISTID-0049",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0050",
    prescriptionId: "PRESCRIPTIONID-0050",
    patientId: "PATIENTID-0050",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-23",
    pharmacistId: "PHARMACISTID-0050",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0051",
    prescriptionId: "PRESCRIPTIONID-0051",
    patientId: "PATIENTID-0051",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-24",
    pharmacistId: "PHARMACISTID-0051",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0052",
    prescriptionId: "PRESCRIPTIONID-0052",
    patientId: "PATIENTID-0052",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-25",
    pharmacistId: "PHARMACISTID-0052",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0053",
    prescriptionId: "PRESCRIPTIONID-0053",
    patientId: "PATIENTID-0053",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-26",
    pharmacistId: "PHARMACISTID-0053",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0054",
    prescriptionId: "PRESCRIPTIONID-0054",
    patientId: "PATIENTID-0054",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-27",
    pharmacistId: "PHARMACISTID-0054",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0055",
    prescriptionId: "PRESCRIPTIONID-0055",
    patientId: "PATIENTID-0055",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-28",
    pharmacistId: "PHARMACISTID-0055",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0056",
    prescriptionId: "PRESCRIPTIONID-0056",
    patientId: "PATIENTID-0056",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-01",
    pharmacistId: "PHARMACISTID-0056",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0057",
    prescriptionId: "PRESCRIPTIONID-0057",
    patientId: "PATIENTID-0057",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-02",
    pharmacistId: "PHARMACISTID-0057",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0058",
    prescriptionId: "PRESCRIPTIONID-0058",
    patientId: "PATIENTID-0058",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-03",
    pharmacistId: "PHARMACISTID-0058",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0059",
    prescriptionId: "PRESCRIPTIONID-0059",
    patientId: "PATIENTID-0059",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-04",
    pharmacistId: "PHARMACISTID-0059",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    dispenseId: "DISPENSEID-0060",
    prescriptionId: "PRESCRIPTIONID-0060",
    patientId: "PATIENTID-0060",
    quantity: (i % 20) + 1,
    dispensedAt: "2026-09-05",
    pharmacistId: "PHARMACISTID-0060",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findPharmacyDispensingById(records, id) {
  return records.find(record => record.dispenseId === id) ?? null;
}
export function filterPharmacyDispensing(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchPharmacyDispensing(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortPharmacyDispensing(records, field = "dispenseId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginatePharmacyDispensing(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizePharmacyDispensing(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updatePharmacyDispensing(records, id, patch = {}) {
  return records.map(record => record.dispenseId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removePharmacyDispensing(records, id) {
  return records.filter(record => record.dispenseId !== id);
}
export function upsertPharmacyDispensing(records, record) {
  const existing = findPharmacyDispensingById(records, record.dispenseId);
  return existing ? updatePharmacyDispensing(records, record.dispenseId, record) : [...records, normalizePharmacyDispensing(record)];
}
export function groupPharmacyDispensingBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countPharmacyDispensingBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupPharmacyDispensingBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapPharmacyDispensingToOptions(records, labelField = "prescriptionId") {
  return records.map(record => ({ value: record.dispenseId, label: String(record[labelField] ?? record.dispenseId) }));
}
export function mergePharmacyDispensingLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.dispenseId === record.dispenseId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditPharmacyDispensingChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculatePharmacyDispensingCompleteness(record = {}) {
  const required = ["dispenseId", "prescriptionId", "patientId", "quantity", "dispensedAt"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1PharmacyDispensing(record = {}) {
  const score = [record.prescriptionId, record.patientId].filter(Boolean).length;
  return { rule: "pharmacy_dispensing-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2PharmacyDispensing(record = {}) {
  const score = [record.patientId, record.quantity].filter(Boolean).length;
  return { rule: "pharmacy_dispensing-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3PharmacyDispensing(record = {}) {
  const score = [record.quantity, record.dispensedAt].filter(Boolean).length;
  return { rule: "pharmacy_dispensing-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4PharmacyDispensing(record = {}) {
  const score = [record.dispensedAt, record.pharmacistId].filter(Boolean).length;
  return { rule: "pharmacy_dispensing-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5PharmacyDispensing(record = {}) {
  const score = [record.pharmacistId, record.status].filter(Boolean).length;
  return { rule: "pharmacy_dispensing-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6PharmacyDispensing(record = {}) {
  const score = [record.status, record.dispenseId].filter(Boolean).length;
  return { rule: "pharmacy_dispensing-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7PharmacyDispensing(record = {}) {
  const score = [record.dispenseId, record.prescriptionId].filter(Boolean).length;
  return { rule: "pharmacy_dispensing-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8PharmacyDispensing(record = {}) {
  const score = [record.prescriptionId, record.patientId].filter(Boolean).length;
  return { rule: "pharmacy_dispensing-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9PharmacyDispensing(record = {}) {
  const score = [record.patientId, record.quantity].filter(Boolean).length;
  return { rule: "pharmacy_dispensing-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10PharmacyDispensing(record = {}) {
  const score = [record.quantity, record.dispensedAt].filter(Boolean).length;
  return { rule: "pharmacy_dispensing-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11PharmacyDispensing(record = {}) {
  const score = [record.dispensedAt, record.pharmacistId].filter(Boolean).length;
  return { rule: "pharmacy_dispensing-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12PharmacyDispensing(record = {}) {
  const score = [record.pharmacistId, record.status].filter(Boolean).length;
  return { rule: "pharmacy_dispensing-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
