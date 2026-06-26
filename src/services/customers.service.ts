import { supabase } from "../lib/auth";

import type {
  Customer,
} from "../components/customers/customer-types";

export const CustomerService = {

  async getAll(userId?: string) {

    let query = supabase
      .from("customers")
      .select("*");

    if (userId) {
      query = query.eq(
        "owner_user_id",
        userId
      );
    }

    return query.order(
      "created_at",
      {
        ascending: false,
      }
    );

  },

  async getById(id: string) {

    return supabase
      .from("customers")
      .select("*")
      .eq("id", id)
      .single();

  },

  async create(
    customer: Partial<Customer>
  ) {

    return supabase
      .from("customers")
      .insert(customer);

  },

  async update(
    id: string,
    customer: Partial<Customer>
  ) {

    return supabase
      .from("customers")
      .update(customer)
      .eq("id", id);

  },

  async delete(id: string) {

    return supabase
      .from("customers")
      .delete()
      .eq("id", id);

  },

};