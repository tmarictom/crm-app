import { supabase } from "../lib/auth";

export const OfferService = {
  async getAll() {
    return supabase
      .from("offers")
      .select(`
        *,
        customers(
          id,
          company_name
        )
      `)
      .order("created_at", {
        ascending: false,
      });
  },

  async getById(id: string) {
    return supabase
      .from("offers")
      .select(`
        *,
        customers(
          id,
          company_name
        )
      `)
      .eq("id", id)
      .single();
  },

  async create(data: any) {
    return supabase
      .from("offers")
      .insert(data);
  },

  async update(
    id: string,
    data: any
  ) {
    return supabase
      .from("offers")
      .update(data)
      .eq("id", id);
  },

  async delete(id: string) {
    return supabase
      .from("offers")
      .delete()
      .eq("id", id);
  },
};