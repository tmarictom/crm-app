import { supabase } from "../lib/auth";

import type { Customer } from "../types";

export const CustomerDetailService = {
  async getById(id: string) {
    return await supabase
      .from("customers")
      .select("*")
      .eq("id", id)
      .single();
  },

  async update(
    id: string,
    data: Partial<Customer>
  ) {
    return await supabase
      .from("customers")
      .update(data)
      .eq("id", id)
      .select()
      .single();
  },

  async delete(id: string) {
    return await supabase
      .from("customers")
      .delete()
      .eq("id", id);
  },

  async getOffers(customerId: string) {
    return await supabase
      .from("offers")
      .select("*")
      .eq("customer_id", customerId)
      .order("created_at", {
        ascending: false,
      });
  },

  async getReminders(customerId: string) {
    return await supabase
      .from("reminders")
      .select("*")
      .eq("customer_id", customerId)
      .order("due_date", {
        ascending: true,
      });
  },

  async getActivities(customerId: string) {
    return await supabase
      .from("activities")
      .select("*")
      .eq("customer_id", customerId)
      .order("created_at", {
        ascending: false,
      });
  },

  async getContacts(customerId: string) {
    return await supabase
      .from("customer_contacts")
      .select("*")
      .eq("customer_id", customerId)
      .order("full_name");
  },

  async getNotes(customerId: string) {
    return await supabase
      .from("customer_notes")
      .select("*")
      .eq("customer_id", customerId)
      .order("created_at", {
        ascending: false,
      });
  },

  async getFiles(customerId: string) {
    return await supabase
      .from("customer_files")
      .select("*")
      .eq("customer_id", customerId)
      .order("created_at", {
        ascending: false,
      });
  },
};