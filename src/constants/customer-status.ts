export const CustomerStatus = {
  LEAD: "Lead",
  ACTIVE: "Active",
  INACTIVE: "Inactive",
} as const;

export const CustomerStatusOptions = [
  CustomerStatus.LEAD,
  CustomerStatus.ACTIVE,
  CustomerStatus.INACTIVE,
];