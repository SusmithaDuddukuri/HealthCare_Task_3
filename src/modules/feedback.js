/** Feedback domain service for VitaCare healthcare operations. */
export const FeedbackFields = ["feedbackId", "patientId", "category", "rating", "comment", "submittedAt", "status"];
export const FeedbackStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createFeedback(input = {}) {
  const now = new Date().toISOString();
  return {
    feedbackId: input.feedbackId ?? null,
    patientId: input.patientId ?? null,
    category: input.category ?? null,
    rating: input.rating ?? null,
    comment: input.comment ?? null,
    submittedAt: input.submittedAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeFeedback(record = {}) {
  const normalized = createFeedback(record);
  if (typeof normalized.feedbackId === "string") normalized.feedbackId = normalized.feedbackId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.category === "string") normalized.category = normalized.category.trim();
  if (typeof normalized.rating === "string") normalized.rating = normalized.rating.trim();
  if (typeof normalized.comment === "string") normalized.comment = normalized.comment.trim();
  if (typeof normalized.submittedAt === "string") normalized.submittedAt = normalized.submittedAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateFeedback(record = {}) {
  const errors = {};
  if (record.feedbackId === null || record.feedbackId === undefined || record.feedbackId === "") errors.feedbackId = "feedbackId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.category === null || record.category === undefined || record.category === "") errors.category = "category is required";
  if (record.rating === null || record.rating === undefined || record.rating === "") errors.rating = "rating is required";
  if (record.comment === null || record.comment === undefined || record.comment === "") errors.comment = "comment is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleFeedbackRecords = [
  {
    feedbackId: "FEEDBACKID-0001",
    patientId: "PATIENTID-0001",
    category: `category $1`,
    rating: (i * 7) % 101,
    comment: `comment $1`,
    submittedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0002",
    patientId: "PATIENTID-0002",
    category: `category $2`,
    rating: (i * 7) % 101,
    comment: `comment $2`,
    submittedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0003",
    patientId: "PATIENTID-0003",
    category: `category $3`,
    rating: (i * 7) % 101,
    comment: `comment $3`,
    submittedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0004",
    patientId: "PATIENTID-0004",
    category: `category $4`,
    rating: (i * 7) % 101,
    comment: `comment $4`,
    submittedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0005",
    patientId: "PATIENTID-0005",
    category: `category $5`,
    rating: (i * 7) % 101,
    comment: `comment $5`,
    submittedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0006",
    patientId: "PATIENTID-0006",
    category: `category $6`,
    rating: (i * 7) % 101,
    comment: `comment $6`,
    submittedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0007",
    patientId: "PATIENTID-0007",
    category: `category $7`,
    rating: (i * 7) % 101,
    comment: `comment $7`,
    submittedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0008",
    patientId: "PATIENTID-0008",
    category: `category $8`,
    rating: (i * 7) % 101,
    comment: `comment $8`,
    submittedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0009",
    patientId: "PATIENTID-0009",
    category: `category $9`,
    rating: (i * 7) % 101,
    comment: `comment $9`,
    submittedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0010",
    patientId: "PATIENTID-0010",
    category: `category $10`,
    rating: (i * 7) % 101,
    comment: `comment $10`,
    submittedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0011",
    patientId: "PATIENTID-0011",
    category: `category $11`,
    rating: (i * 7) % 101,
    comment: `comment $11`,
    submittedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0012",
    patientId: "PATIENTID-0012",
    category: `category $12`,
    rating: (i * 7) % 101,
    comment: `comment $12`,
    submittedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0013",
    patientId: "PATIENTID-0013",
    category: `category $13`,
    rating: (i * 7) % 101,
    comment: `comment $13`,
    submittedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0014",
    patientId: "PATIENTID-0014",
    category: `category $14`,
    rating: (i * 7) % 101,
    comment: `comment $14`,
    submittedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0015",
    patientId: "PATIENTID-0015",
    category: `category $15`,
    rating: (i * 7) % 101,
    comment: `comment $15`,
    submittedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0016",
    patientId: "PATIENTID-0016",
    category: `category $16`,
    rating: (i * 7) % 101,
    comment: `comment $16`,
    submittedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0017",
    patientId: "PATIENTID-0017",
    category: `category $17`,
    rating: (i * 7) % 101,
    comment: `comment $17`,
    submittedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0018",
    patientId: "PATIENTID-0018",
    category: `category $18`,
    rating: (i * 7) % 101,
    comment: `comment $18`,
    submittedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0019",
    patientId: "PATIENTID-0019",
    category: `category $19`,
    rating: (i * 7) % 101,
    comment: `comment $19`,
    submittedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0020",
    patientId: "PATIENTID-0020",
    category: `category $20`,
    rating: (i * 7) % 101,
    comment: `comment $20`,
    submittedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0021",
    patientId: "PATIENTID-0021",
    category: `category $21`,
    rating: (i * 7) % 101,
    comment: `comment $21`,
    submittedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0022",
    patientId: "PATIENTID-0022",
    category: `category $22`,
    rating: (i * 7) % 101,
    comment: `comment $22`,
    submittedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0023",
    patientId: "PATIENTID-0023",
    category: `category $23`,
    rating: (i * 7) % 101,
    comment: `comment $23`,
    submittedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0024",
    patientId: "PATIENTID-0024",
    category: `category $24`,
    rating: (i * 7) % 101,
    comment: `comment $24`,
    submittedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0025",
    patientId: "PATIENTID-0025",
    category: `category $25`,
    rating: (i * 7) % 101,
    comment: `comment $25`,
    submittedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0026",
    patientId: "PATIENTID-0026",
    category: `category $26`,
    rating: (i * 7) % 101,
    comment: `comment $26`,
    submittedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0027",
    patientId: "PATIENTID-0027",
    category: `category $27`,
    rating: (i * 7) % 101,
    comment: `comment $27`,
    submittedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0028",
    patientId: "PATIENTID-0028",
    category: `category $28`,
    rating: (i * 7) % 101,
    comment: `comment $28`,
    submittedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0029",
    patientId: "PATIENTID-0029",
    category: `category $29`,
    rating: (i * 7) % 101,
    comment: `comment $29`,
    submittedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0030",
    patientId: "PATIENTID-0030",
    category: `category $30`,
    rating: (i * 7) % 101,
    comment: `comment $30`,
    submittedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0031",
    patientId: "PATIENTID-0031",
    category: `category $31`,
    rating: (i * 7) % 101,
    comment: `comment $31`,
    submittedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0032",
    patientId: "PATIENTID-0032",
    category: `category $32`,
    rating: (i * 7) % 101,
    comment: `comment $32`,
    submittedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0033",
    patientId: "PATIENTID-0033",
    category: `category $33`,
    rating: (i * 7) % 101,
    comment: `comment $33`,
    submittedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0034",
    patientId: "PATIENTID-0034",
    category: `category $34`,
    rating: (i * 7) % 101,
    comment: `comment $34`,
    submittedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0035",
    patientId: "PATIENTID-0035",
    category: `category $35`,
    rating: (i * 7) % 101,
    comment: `comment $35`,
    submittedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0036",
    patientId: "PATIENTID-0036",
    category: `category $36`,
    rating: (i * 7) % 101,
    comment: `comment $36`,
    submittedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0037",
    patientId: "PATIENTID-0037",
    category: `category $37`,
    rating: (i * 7) % 101,
    comment: `comment $37`,
    submittedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0038",
    patientId: "PATIENTID-0038",
    category: `category $38`,
    rating: (i * 7) % 101,
    comment: `comment $38`,
    submittedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0039",
    patientId: "PATIENTID-0039",
    category: `category $39`,
    rating: (i * 7) % 101,
    comment: `comment $39`,
    submittedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0040",
    patientId: "PATIENTID-0040",
    category: `category $40`,
    rating: (i * 7) % 101,
    comment: `comment $40`,
    submittedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0041",
    patientId: "PATIENTID-0041",
    category: `category $41`,
    rating: (i * 7) % 101,
    comment: `comment $41`,
    submittedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0042",
    patientId: "PATIENTID-0042",
    category: `category $42`,
    rating: (i * 7) % 101,
    comment: `comment $42`,
    submittedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0043",
    patientId: "PATIENTID-0043",
    category: `category $43`,
    rating: (i * 7) % 101,
    comment: `comment $43`,
    submittedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0044",
    patientId: "PATIENTID-0044",
    category: `category $44`,
    rating: (i * 7) % 101,
    comment: `comment $44`,
    submittedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0045",
    patientId: "PATIENTID-0045",
    category: `category $45`,
    rating: (i * 7) % 101,
    comment: `comment $45`,
    submittedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0046",
    patientId: "PATIENTID-0046",
    category: `category $46`,
    rating: (i * 7) % 101,
    comment: `comment $46`,
    submittedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0047",
    patientId: "PATIENTID-0047",
    category: `category $47`,
    rating: (i * 7) % 101,
    comment: `comment $47`,
    submittedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0048",
    patientId: "PATIENTID-0048",
    category: `category $48`,
    rating: (i * 7) % 101,
    comment: `comment $48`,
    submittedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0049",
    patientId: "PATIENTID-0049",
    category: `category $49`,
    rating: (i * 7) % 101,
    comment: `comment $49`,
    submittedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0050",
    patientId: "PATIENTID-0050",
    category: `category $50`,
    rating: (i * 7) % 101,
    comment: `comment $50`,
    submittedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0051",
    patientId: "PATIENTID-0051",
    category: `category $51`,
    rating: (i * 7) % 101,
    comment: `comment $51`,
    submittedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0052",
    patientId: "PATIENTID-0052",
    category: `category $52`,
    rating: (i * 7) % 101,
    comment: `comment $52`,
    submittedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0053",
    patientId: "PATIENTID-0053",
    category: `category $53`,
    rating: (i * 7) % 101,
    comment: `comment $53`,
    submittedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0054",
    patientId: "PATIENTID-0054",
    category: `category $54`,
    rating: (i * 7) % 101,
    comment: `comment $54`,
    submittedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0055",
    patientId: "PATIENTID-0055",
    category: `category $55`,
    rating: (i * 7) % 101,
    comment: `comment $55`,
    submittedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0056",
    patientId: "PATIENTID-0056",
    category: `category $56`,
    rating: (i * 7) % 101,
    comment: `comment $56`,
    submittedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0057",
    patientId: "PATIENTID-0057",
    category: `category $57`,
    rating: (i * 7) % 101,
    comment: `comment $57`,
    submittedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0058",
    patientId: "PATIENTID-0058",
    category: `category $58`,
    rating: (i * 7) % 101,
    comment: `comment $58`,
    submittedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0059",
    patientId: "PATIENTID-0059",
    category: `category $59`,
    rating: (i * 7) % 101,
    comment: `comment $59`,
    submittedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0060",
    patientId: "PATIENTID-0060",
    category: `category $60`,
    rating: (i * 7) % 101,
    comment: `comment $60`,
    submittedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findFeedbackById(records, id) {
  return records.find(record => record.feedbackId === id) ?? null;
}
export function filterFeedback(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchFeedback(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortFeedback(records, field = "feedbackId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateFeedback(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeFeedback(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateFeedback(records, id, patch = {}) {
  return records.map(record => record.feedbackId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeFeedback(records, id) {
  return records.filter(record => record.feedbackId !== id);
}
export function upsertFeedback(records, record) {
  const existing = findFeedbackById(records, record.feedbackId);
  return existing ? updateFeedback(records, record.feedbackId, record) : [...records, normalizeFeedback(record)];
}
export function groupFeedbackBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countFeedbackBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupFeedbackBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapFeedbackToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.feedbackId, label: String(record[labelField] ?? record.feedbackId) }));
}
export function mergeFeedbackLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.feedbackId === record.feedbackId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditFeedbackChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateFeedbackCompleteness(record = {}) {
  const required = ["feedbackId", "patientId", "category", "rating", "comment"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Feedback(record = {}) {
  const score = [record.patientId, record.category].filter(Boolean).length;
  return { rule: "feedback-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Feedback(record = {}) {
  const score = [record.category, record.rating].filter(Boolean).length;
  return { rule: "feedback-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Feedback(record = {}) {
  const score = [record.rating, record.comment].filter(Boolean).length;
  return { rule: "feedback-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Feedback(record = {}) {
  const score = [record.comment, record.submittedAt].filter(Boolean).length;
  return { rule: "feedback-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Feedback(record = {}) {
  const score = [record.submittedAt, record.status].filter(Boolean).length;
  return { rule: "feedback-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Feedback(record = {}) {
  const score = [record.status, record.feedbackId].filter(Boolean).length;
  return { rule: "feedback-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Feedback(record = {}) {
  const score = [record.feedbackId, record.patientId].filter(Boolean).length;
  return { rule: "feedback-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Feedback(record = {}) {
  const score = [record.patientId, record.category].filter(Boolean).length;
  return { rule: "feedback-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Feedback(record = {}) {
  const score = [record.category, record.rating].filter(Boolean).length;
  return { rule: "feedback-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Feedback(record = {}) {
  const score = [record.rating, record.comment].filter(Boolean).length;
  return { rule: "feedback-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Feedback(record = {}) {
  const score = [record.comment, record.submittedAt].filter(Boolean).length;
  return { rule: "feedback-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Feedback(record = {}) {
  const score = [record.submittedAt, record.status].filter(Boolean).length;
  return { rule: "feedback-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
