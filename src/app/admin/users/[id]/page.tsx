"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import { CRMLayout } from "../../../../components/layout/crm-layout";
import { supabase } from "../../../../lib/auth";

export default function UserDetailsPage() {
  const params = useParams();

  const [loading, setLoading] =
    useState(true);

  const [fullName, setFullName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [role, setRole] =
    useState("sales");

  const [newPassword, setNewPassword] =
    useState("");

  async function loadUser() {
    const { data, error } =
      await supabase
        .from("profiles")
        .select("*")
        .eq("id", params.id)
        .single();

    if (error) {
      console.error(error);
      return;
    }

    setFullName(
      data.full_name || ""
    );

    setEmail(
      data.email || ""
    );

    setRole(
      data.role || "sales"
    );

    setLoading(false);
  }

async function saveUser() {
  const response =
    await fetch(
      "/api/admin/update-user",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          userId: params.id,
          fullName,
          email,
          role,
          password:
            newPassword.trim()
              ? newPassword
              : null,
        }),
      }
    );

  const result =
    await response.json();

  if (!response.ok) {
    alert(
      result.error ||
        "Failed to save user"
    );
    return;
  }

  setNewPassword("");

  alert(
    "User updated successfully"
  );
}

  useEffect(() => {
    loadUser();
  }, []);

  if (loading) {
    return (
      <CRMLayout>
        Loading...
      </CRMLayout>
    );
  }

  return (
    <CRMLayout>
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">
          User Details
        </h1>

        <p className="text-slate-500">
          Manage user profile
        </p>
      </div>

      <div
        className="
          bg-white
          rounded-3xl
          border
          border-slate-200
          p-8
        "
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-2 font-medium">
              Full Name
            </label>

            <input
              value={fullName}
              onChange={(e) =>
                setFullName(
                  e.target.value
                )
              }
              className="
                w-full
                h-12
                rounded-2xl
                border
                border-slate-200
                px-4
              "
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Email
            </label>

<input
  value={email}
  onChange={(e) =>
    setEmail(e.target.value)
  }
              className="
                w-full
                h-12
                rounded-2xl
                border
                border-slate-200
                px-4
                bg-slate-100
              "
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Role
            </label>

            <select
              value={role}
              onChange={(e) =>
                setRole(
                  e.target.value
                )
              }
              className="
                w-full
                h-12
                rounded-2xl
                border
                border-slate-200
                px-4
                bg-white
              "
            >
              <option value="sales">
                Sales
              </option>

              <option value="manager">
                Manager
              </option>

              <option value="admin">
                Admin
              </option>
            </select>
          </div>

          <div>
            <label className="block mb-2 font-medium">
              New Password
            </label>

            <input
              type="password"
              value={newPassword}
              onChange={(e) =>
                setNewPassword(
                  e.target.value
                )
              }
              placeholder="Leave empty to keep current password"
              className="
                w-full
                h-12
                rounded-2xl
                border
                border-slate-200
                px-4
              "
            />
          </div>
        </div>

        <button
          onClick={saveUser}
          className="
            mt-8
            h-12
            px-8
            rounded-2xl
            bg-indigo-600
            hover:bg-indigo-700
            text-white
            font-medium
          "
        >
          Save Changes
        </button>
      </div>
    </CRMLayout>
  );
}