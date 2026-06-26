export type UserRole =
  | "admin"
  | "manager"
  | "sales";

export interface UserProfile {
  id: string;

  full_name?: string;

  email?: string;

  role: UserRole;
}