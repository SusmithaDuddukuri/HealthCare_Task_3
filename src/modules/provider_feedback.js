/** ProviderFeedback domain service for VitaCare healthcare operations. */
export const ProviderFeedbackFields = ["feedbackId", "providerId", "reviewerId", "category", "rating", "comment", "createdAt"];
export const ProviderFeedbackStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createProviderFeedback(input = {}) {
  const now = new Date().toISOString();
  return {
    feedbackId: input.feedbackId ?? null,
    providerId: input.providerId ?? null,
    reviewerId: input.reviewerId ?? null,
    category: input.category ?? null,
    rating: input.rating ?? null,
    comment: input.comment ?? null,
    createdAt: input.createdAt ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeProviderFeedback(record = {}) {
  const normalized = createProviderFeedback(record);
  if (typeof normalized.feedbackId === "string") normalized.feedbackId = normalized.feedbackId.trim();
  if (typeof normalized.providerId === "string") normalized.providerId = normalized.providerId.trim();
  if (typeof normalized.reviewerId === "string") normalized.reviewerId = normalized.reviewerId.trim();
  if (typeof normalized.category === "string") normalized.category = normalized.category.trim();
  if (typeof normalized.rating === "string") normalized.rating = normalized.rating.trim();
  if (typeof normalized.comment === "string") normalized.comment = normalized.comment.trim();
  if (typeof normalized.createdAt === "string") normalized.createdAt = normalized.createdAt.trim();
  return normalized;
}
export function validateProviderFeedback(record = {}) {
  const errors = {};
  if (record.feedbackId === null || record.feedbackId === undefined || record.feedbackId === "") errors.feedbackId = "feedbackId is required";
  if (record.providerId === null || record.providerId === undefined || record.providerId === "") errors.providerId = "providerId is required";
  if (record.reviewerId === null || record.reviewerId === undefined || record.reviewerId === "") errors.reviewerId = "reviewerId is required";
  if (record.category === null || record.category === undefined || record.category === "") errors.category = "category is required";
  if (record.rating === null || record.rating === undefined || record.rating === "") errors.rating = "rating is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleProviderFeedbackRecords = [
  {
    feedbackId: "FEEDBACKID-0001",
    providerId: "PROVIDERID-0001",
    reviewerId: "REVIEWERID-0001",
    category: `category $1`,
    rating: (i * 7) % 101,
    comment: `comment $1`,
    createdAt: "2026-09-02",
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0002",
    providerId: "PROVIDERID-0002",
    reviewerId: "REVIEWERID-0002",
    category: `category $2`,
    rating: (i * 7) % 101,
    comment: `comment $2`,
    createdAt: "2026-09-03",
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0003",
    providerId: "PROVIDERID-0003",
    reviewerId: "REVIEWERID-0003",
    category: `category $3`,
    rating: (i * 7) % 101,
    comment: `comment $3`,
    createdAt: "2026-09-04",
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0004",
    providerId: "PROVIDERID-0004",
    reviewerId: "REVIEWERID-0004",
    category: `category $4`,
    rating: (i * 7) % 101,
    comment: `comment $4`,
    createdAt: "2026-09-05",
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0005",
    providerId: "PROVIDERID-0005",
    reviewerId: "REVIEWERID-0005",
    category: `category $5`,
    rating: (i * 7) % 101,
    comment: `comment $5`,
    createdAt: "2026-09-06",
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0006",
    providerId: "PROVIDERID-0006",
    reviewerId: "REVIEWERID-0006",
    category: `category $6`,
    rating: (i * 7) % 101,
    comment: `comment $6`,
    createdAt: "2026-09-07",
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0007",
    providerId: "PROVIDERID-0007",
    reviewerId: "REVIEWERID-0007",
    category: `category $7`,
    rating: (i * 7) % 101,
    comment: `comment $7`,
    createdAt: "2026-09-08",
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0008",
    providerId: "PROVIDERID-0008",
    reviewerId: "REVIEWERID-0008",
    category: `category $8`,
    rating: (i * 7) % 101,
    comment: `comment $8`,
    createdAt: "2026-09-09",
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0009",
    providerId: "PROVIDERID-0009",
    reviewerId: "REVIEWERID-0009",
    category: `category $9`,
    rating: (i * 7) % 101,
    comment: `comment $9`,
    createdAt: "2026-09-10",
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0010",
    providerId: "PROVIDERID-0010",
    reviewerId: "REVIEWERID-0010",
    category: `category $10`,
    rating: (i * 7) % 101,
    comment: `comment $10`,
    createdAt: "2026-09-11",
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0011",
    providerId: "PROVIDERID-0011",
    reviewerId: "REVIEWERID-0011",
    category: `category $11`,
    rating: (i * 7) % 101,
    comment: `comment $11`,
    createdAt: "2026-09-12",
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0012",
    providerId: "PROVIDERID-0012",
    reviewerId: "REVIEWERID-0012",
    category: `category $12`,
    rating: (i * 7) % 101,
    comment: `comment $12`,
    createdAt: "2026-09-13",
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0013",
    providerId: "PROVIDERID-0013",
    reviewerId: "REVIEWERID-0013",
    category: `category $13`,
    rating: (i * 7) % 101,
    comment: `comment $13`,
    createdAt: "2026-09-14",
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0014",
    providerId: "PROVIDERID-0014",
    reviewerId: "REVIEWERID-0014",
    category: `category $14`,
    rating: (i * 7) % 101,
    comment: `comment $14`,
    createdAt: "2026-09-15",
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0015",
    providerId: "PROVIDERID-0015",
    reviewerId: "REVIEWERID-0015",
    category: `category $15`,
    rating: (i * 7) % 101,
    comment: `comment $15`,
    createdAt: "2026-09-16",
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0016",
    providerId: "PROVIDERID-0016",
    reviewerId: "REVIEWERID-0016",
    category: `category $16`,
    rating: (i * 7) % 101,
    comment: `comment $16`,
    createdAt: "2026-09-17",
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0017",
    providerId: "PROVIDERID-0017",
    reviewerId: "REVIEWERID-0017",
    category: `category $17`,
    rating: (i * 7) % 101,
    comment: `comment $17`,
    createdAt: "2026-09-18",
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0018",
    providerId: "PROVIDERID-0018",
    reviewerId: "REVIEWERID-0018",
    category: `category $18`,
    rating: (i * 7) % 101,
    comment: `comment $18`,
    createdAt: "2026-09-19",
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0019",
    providerId: "PROVIDERID-0019",
    reviewerId: "REVIEWERID-0019",
    category: `category $19`,
    rating: (i * 7) % 101,
    comment: `comment $19`,
    createdAt: "2026-09-20",
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0020",
    providerId: "PROVIDERID-0020",
    reviewerId: "REVIEWERID-0020",
    category: `category $20`,
    rating: (i * 7) % 101,
    comment: `comment $20`,
    createdAt: "2026-09-21",
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0021",
    providerId: "PROVIDERID-0021",
    reviewerId: "REVIEWERID-0021",
    category: `category $21`,
    rating: (i * 7) % 101,
    comment: `comment $21`,
    createdAt: "2026-09-22",
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0022",
    providerId: "PROVIDERID-0022",
    reviewerId: "REVIEWERID-0022",
    category: `category $22`,
    rating: (i * 7) % 101,
    comment: `comment $22`,
    createdAt: "2026-09-23",
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0023",
    providerId: "PROVIDERID-0023",
    reviewerId: "REVIEWERID-0023",
    category: `category $23`,
    rating: (i * 7) % 101,
    comment: `comment $23`,
    createdAt: "2026-09-24",
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0024",
    providerId: "PROVIDERID-0024",
    reviewerId: "REVIEWERID-0024",
    category: `category $24`,
    rating: (i * 7) % 101,
    comment: `comment $24`,
    createdAt: "2026-09-25",
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0025",
    providerId: "PROVIDERID-0025",
    reviewerId: "REVIEWERID-0025",
    category: `category $25`,
    rating: (i * 7) % 101,
    comment: `comment $25`,
    createdAt: "2026-09-26",
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0026",
    providerId: "PROVIDERID-0026",
    reviewerId: "REVIEWERID-0026",
    category: `category $26`,
    rating: (i * 7) % 101,
    comment: `comment $26`,
    createdAt: "2026-09-27",
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0027",
    providerId: "PROVIDERID-0027",
    reviewerId: "REVIEWERID-0027",
    category: `category $27`,
    rating: (i * 7) % 101,
    comment: `comment $27`,
    createdAt: "2026-09-28",
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0028",
    providerId: "PROVIDERID-0028",
    reviewerId: "REVIEWERID-0028",
    category: `category $28`,
    rating: (i * 7) % 101,
    comment: `comment $28`,
    createdAt: "2026-09-01",
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0029",
    providerId: "PROVIDERID-0029",
    reviewerId: "REVIEWERID-0029",
    category: `category $29`,
    rating: (i * 7) % 101,
    comment: `comment $29`,
    createdAt: "2026-09-02",
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0030",
    providerId: "PROVIDERID-0030",
    reviewerId: "REVIEWERID-0030",
    category: `category $30`,
    rating: (i * 7) % 101,
    comment: `comment $30`,
    createdAt: "2026-09-03",
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0031",
    providerId: "PROVIDERID-0031",
    reviewerId: "REVIEWERID-0031",
    category: `category $31`,
    rating: (i * 7) % 101,
    comment: `comment $31`,
    createdAt: "2026-09-04",
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0032",
    providerId: "PROVIDERID-0032",
    reviewerId: "REVIEWERID-0032",
    category: `category $32`,
    rating: (i * 7) % 101,
    comment: `comment $32`,
    createdAt: "2026-09-05",
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0033",
    providerId: "PROVIDERID-0033",
    reviewerId: "REVIEWERID-0033",
    category: `category $33`,
    rating: (i * 7) % 101,
    comment: `comment $33`,
    createdAt: "2026-09-06",
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0034",
    providerId: "PROVIDERID-0034",
    reviewerId: "REVIEWERID-0034",
    category: `category $34`,
    rating: (i * 7) % 101,
    comment: `comment $34`,
    createdAt: "2026-09-07",
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0035",
    providerId: "PROVIDERID-0035",
    reviewerId: "REVIEWERID-0035",
    category: `category $35`,
    rating: (i * 7) % 101,
    comment: `comment $35`,
    createdAt: "2026-09-08",
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0036",
    providerId: "PROVIDERID-0036",
    reviewerId: "REVIEWERID-0036",
    category: `category $36`,
    rating: (i * 7) % 101,
    comment: `comment $36`,
    createdAt: "2026-09-09",
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0037",
    providerId: "PROVIDERID-0037",
    reviewerId: "REVIEWERID-0037",
    category: `category $37`,
    rating: (i * 7) % 101,
    comment: `comment $37`,
    createdAt: "2026-09-10",
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0038",
    providerId: "PROVIDERID-0038",
    reviewerId: "REVIEWERID-0038",
    category: `category $38`,
    rating: (i * 7) % 101,
    comment: `comment $38`,
    createdAt: "2026-09-11",
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0039",
    providerId: "PROVIDERID-0039",
    reviewerId: "REVIEWERID-0039",
    category: `category $39`,
    rating: (i * 7) % 101,
    comment: `comment $39`,
    createdAt: "2026-09-12",
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0040",
    providerId: "PROVIDERID-0040",
    reviewerId: "REVIEWERID-0040",
    category: `category $40`,
    rating: (i * 7) % 101,
    comment: `comment $40`,
    createdAt: "2026-09-13",
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0041",
    providerId: "PROVIDERID-0041",
    reviewerId: "REVIEWERID-0041",
    category: `category $41`,
    rating: (i * 7) % 101,
    comment: `comment $41`,
    createdAt: "2026-09-14",
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0042",
    providerId: "PROVIDERID-0042",
    reviewerId: "REVIEWERID-0042",
    category: `category $42`,
    rating: (i * 7) % 101,
    comment: `comment $42`,
    createdAt: "2026-09-15",
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0043",
    providerId: "PROVIDERID-0043",
    reviewerId: "REVIEWERID-0043",
    category: `category $43`,
    rating: (i * 7) % 101,
    comment: `comment $43`,
    createdAt: "2026-09-16",
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0044",
    providerId: "PROVIDERID-0044",
    reviewerId: "REVIEWERID-0044",
    category: `category $44`,
    rating: (i * 7) % 101,
    comment: `comment $44`,
    createdAt: "2026-09-17",
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0045",
    providerId: "PROVIDERID-0045",
    reviewerId: "REVIEWERID-0045",
    category: `category $45`,
    rating: (i * 7) % 101,
    comment: `comment $45`,
    createdAt: "2026-09-18",
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0046",
    providerId: "PROVIDERID-0046",
    reviewerId: "REVIEWERID-0046",
    category: `category $46`,
    rating: (i * 7) % 101,
    comment: `comment $46`,
    createdAt: "2026-09-19",
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0047",
    providerId: "PROVIDERID-0047",
    reviewerId: "REVIEWERID-0047",
    category: `category $47`,
    rating: (i * 7) % 101,
    comment: `comment $47`,
    createdAt: "2026-09-20",
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0048",
    providerId: "PROVIDERID-0048",
    reviewerId: "REVIEWERID-0048",
    category: `category $48`,
    rating: (i * 7) % 101,
    comment: `comment $48`,
    createdAt: "2026-09-21",
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0049",
    providerId: "PROVIDERID-0049",
    reviewerId: "REVIEWERID-0049",
    category: `category $49`,
    rating: (i * 7) % 101,
    comment: `comment $49`,
    createdAt: "2026-09-22",
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0050",
    providerId: "PROVIDERID-0050",
    reviewerId: "REVIEWERID-0050",
    category: `category $50`,
    rating: (i * 7) % 101,
    comment: `comment $50`,
    createdAt: "2026-09-23",
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0051",
    providerId: "PROVIDERID-0051",
    reviewerId: "REVIEWERID-0051",
    category: `category $51`,
    rating: (i * 7) % 101,
    comment: `comment $51`,
    createdAt: "2026-09-24",
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0052",
    providerId: "PROVIDERID-0052",
    reviewerId: "REVIEWERID-0052",
    category: `category $52`,
    rating: (i * 7) % 101,
    comment: `comment $52`,
    createdAt: "2026-09-25",
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0053",
    providerId: "PROVIDERID-0053",
    reviewerId: "REVIEWERID-0053",
    category: `category $53`,
    rating: (i * 7) % 101,
    comment: `comment $53`,
    createdAt: "2026-09-26",
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0054",
    providerId: "PROVIDERID-0054",
    reviewerId: "REVIEWERID-0054",
    category: `category $54`,
    rating: (i * 7) % 101,
    comment: `comment $54`,
    createdAt: "2026-09-27",
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0055",
    providerId: "PROVIDERID-0055",
    reviewerId: "REVIEWERID-0055",
    category: `category $55`,
    rating: (i * 7) % 101,
    comment: `comment $55`,
    createdAt: "2026-09-28",
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0056",
    providerId: "PROVIDERID-0056",
    reviewerId: "REVIEWERID-0056",
    category: `category $56`,
    rating: (i * 7) % 101,
    comment: `comment $56`,
    createdAt: "2026-09-01",
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0057",
    providerId: "PROVIDERID-0057",
    reviewerId: "REVIEWERID-0057",
    category: `category $57`,
    rating: (i * 7) % 101,
    comment: `comment $57`,
    createdAt: "2026-09-02",
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0058",
    providerId: "PROVIDERID-0058",
    reviewerId: "REVIEWERID-0058",
    category: `category $58`,
    rating: (i * 7) % 101,
    comment: `comment $58`,
    createdAt: "2026-09-03",
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0059",
    providerId: "PROVIDERID-0059",
    reviewerId: "REVIEWERID-0059",
    category: `category $59`,
    rating: (i * 7) % 101,
    comment: `comment $59`,
    createdAt: "2026-09-04",
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    feedbackId: "FEEDBACKID-0060",
    providerId: "PROVIDERID-0060",
    reviewerId: "REVIEWERID-0060",
    category: `category $60`,
    rating: (i * 7) % 101,
    comment: `comment $60`,
    createdAt: "2026-09-05",
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findProviderFeedbackById(records, id) {
  return records.find(record => record.feedbackId === id) ?? null;
}
export function filterProviderFeedback(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchProviderFeedback(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortProviderFeedback(records, field = "feedbackId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateProviderFeedback(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeProviderFeedback(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateProviderFeedback(records, id, patch = {}) {
  return records.map(record => record.feedbackId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeProviderFeedback(records, id) {
  return records.filter(record => record.feedbackId !== id);
}
export function upsertProviderFeedback(records, record) {
  const existing = findProviderFeedbackById(records, record.feedbackId);
  return existing ? updateProviderFeedback(records, record.feedbackId, record) : [...records, normalizeProviderFeedback(record)];
}
export function groupProviderFeedbackBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countProviderFeedbackBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupProviderFeedbackBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapProviderFeedbackToOptions(records, labelField = "providerId") {
  return records.map(record => ({ value: record.feedbackId, label: String(record[labelField] ?? record.feedbackId) }));
}
export function mergeProviderFeedbackLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.feedbackId === record.feedbackId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditProviderFeedbackChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateProviderFeedbackCompleteness(record = {}) {
  const required = ["feedbackId", "providerId", "reviewerId", "category", "rating"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1ProviderFeedback(record = {}) {
  const score = [record.providerId, record.reviewerId].filter(Boolean).length;
  return { rule: "provider_feedback-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2ProviderFeedback(record = {}) {
  const score = [record.reviewerId, record.category].filter(Boolean).length;
  return { rule: "provider_feedback-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3ProviderFeedback(record = {}) {
  const score = [record.category, record.rating].filter(Boolean).length;
  return { rule: "provider_feedback-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4ProviderFeedback(record = {}) {
  const score = [record.rating, record.comment].filter(Boolean).length;
  return { rule: "provider_feedback-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5ProviderFeedback(record = {}) {
  const score = [record.comment, record.createdAt].filter(Boolean).length;
  return { rule: "provider_feedback-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6ProviderFeedback(record = {}) {
  const score = [record.createdAt, record.feedbackId].filter(Boolean).length;
  return { rule: "provider_feedback-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7ProviderFeedback(record = {}) {
  const score = [record.feedbackId, record.providerId].filter(Boolean).length;
  return { rule: "provider_feedback-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8ProviderFeedback(record = {}) {
  const score = [record.providerId, record.reviewerId].filter(Boolean).length;
  return { rule: "provider_feedback-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9ProviderFeedback(record = {}) {
  const score = [record.reviewerId, record.category].filter(Boolean).length;
  return { rule: "provider_feedback-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10ProviderFeedback(record = {}) {
  const score = [record.category, record.rating].filter(Boolean).length;
  return { rule: "provider_feedback-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11ProviderFeedback(record = {}) {
  const score = [record.rating, record.comment].filter(Boolean).length;
  return { rule: "provider_feedback-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12ProviderFeedback(record = {}) {
  const score = [record.comment, record.createdAt].filter(Boolean).length;
  return { rule: "provider_feedback-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
