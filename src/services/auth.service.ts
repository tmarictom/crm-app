import { supabase } from "../lib/auth";

export const AuthService = {

  async getCurrentUser() {

    return supabase.auth.getUser();

  },

  async signIn(
    email: string,
    password: string
  ) {

    return supabase.auth.signInWithPassword({
      email,
      password,
    });

  },

  async signOut() {

    return supabase.auth.signOut();

  },

};