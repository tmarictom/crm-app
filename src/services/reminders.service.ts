import { supabase } from "../lib/auth";

export type ReminderInput = {
  customer_id: string;
  title: string;
  description?: string;
  due_date: string;
  completed?: boolean;
};

export const ReminderService = {
  async getAll() {
    return supabase
      .from("reminders")
      .select(`
        *,
        customers(
          id,
          company_name
        )
      `)
      .order("due_date", {
        ascending: true,
      });
  },

  async getById(id: string) {
    return supabase
      .from("reminders")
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

  async create(data: ReminderInput) {
    return supabase
      .from("reminders")
      .insert(data);
  },

  async update(
    id: string,
    data: Partial<ReminderInput>
  ) {
    return supabase
      .from("reminders")
      .update(data)
      .eq("id", id);
  },

  async complete(id: string) {
    return supabase
      .from("reminders")
      .update({
        completed: true,
      })
      .eq("id", id);
  },

  async reopen(id: string) {
    return supabase
      .from("reminders")
      .update({
        completed: false,
      })
      .eq("id", id);
  },

  async delete(id: string) {
    return supabase
      .from("reminders")
      .delete()
      .eq("id", id);
  },
};