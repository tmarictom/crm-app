import { supabase } from "../lib/auth";

import type { UserProfile } from "../types";

export const UserService = {

  async getAll() {

    return supabase
      .from("profiles")
      .select("*")
      .order("full_name");

  },

  async getById(id: string) {

    return supabase
      .from("profiles")
      .select("*")
      .eq("id", id)
      .single();

  },

  async update(
    id: string,
    data: Partial<UserProfile>
  ) {

    return supabase
      .from("profiles")
      .update(data)
      .eq("id", id);

  },

  async updateRole(
    id: string,
    role: UserProfile["role"]
  ) {

    return supabase
      .from("profiles")
      .update({
        role,
      })
      .eq("id", id);

  },

};