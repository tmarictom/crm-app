export const OfferStatus = {
  DRAFT: "Draft",
  SENT: "Sent",
  NEGOTIATION: "Negotiation",
  WON: "Won",
  LOST: "Lost",
} as const;

export const OfferStatusOptions =
  Object.values(OfferStatus);