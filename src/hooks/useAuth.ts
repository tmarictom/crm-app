"use client";

import { useEffect, useState } from "react";

import { AuthService } from "../services/auth.service";
import { UserService } from "../services/users.service";

import type { UserProfile } from "../types";

export function useAuth() {
  const [user, setUser] = useState<any>(null);

  const [profile, setProfile] =
    useState<UserProfile | null>(null);

  const [loading, setLoading] =
    useState(true);

  async function loadUser() {
    setLoading(true);

    try {
      const {
        data: { user },
      } = await AuthService.getCurrentUser();

      setUser(user);

      if (!user) {
        setProfile(null);
        return;
      }

      const {
        data,
        error,
      } = await UserService.getById(user.id);

      if (error) {
        console.error(error);
        setProfile(null);
        return;
      }

      setProfile(data);
    } catch (err) {
      console.error(err);
      setProfile(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUser();
  }, []);

  return {
    user,
    profile,
    loading,
    reload: loadUser,
  };
}