export const UserRole = {
  ADMIN: "admin",
  MANAGER: "manager",
  SALES: "sales",
} as const;

export const UserRoleOptions =
  Object.values(UserRole);