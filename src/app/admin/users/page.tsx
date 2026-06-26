"use client";

import Link from "next/link";

import { useEffect, useState } from "react";

import { CRMLayout } from "../../../components/layout/crm-layout";
import { supabase } from "../../../lib/auth";

export default function UsersPage() {
  const [profiles, setProfiles] =
    useState<any[]>([]);

  const [customerCounts, setCustomerCounts] =
    useState<Record<string, number>>({});

  const [fullName, setFullName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [newRole, setNewRole] =
    useState("sales");

  async function loadUsers() {
    const { data, error } =
      await supabase
        .from("profiles")
        .select("*")
        .order("created_at", {
          ascending: false,
        });

    if (error) {
      console.error(error);
      return;
    }

    setProfiles(data || []);
  }

  async function loadCustomerCounts() {
    const { data, error } =
      await supabase
        .from("customers")
        .select("assigned_to");

    if (error) {
      console.error(error);
      return;
    }

    const counts: Record<
      string,
      number
    > = {};

    (data || []).forEach(
      (customer: any) => {
        if (!customer.assigned_to)
          return;

        counts[
          customer.assigned_to
        ] =
          (counts[
            customer.assigned_to
          ] || 0) + 1;
      }
    );

    setCustomerCounts(counts);
  }

  async function createUser() {
    try {
      const response = await fetch(
        "/api/admin/create-user",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            fullName,
            email,
            password,
            role: newRole,
          }),
        }
      );

      const result =
        await response.json();

      if (!response.ok) {
        alert(
          result.error ||
            "Failed to create user"
        );
        return;
      }

      setFullName("");
      setEmail("");
      setPassword("");
      setNewRole("sales");

      await loadUsers();

      alert(
        "User created successfully"
      );
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  }

  async function updateRole(
    id: string,
    role: string
  ) {
    const { error } = await supabase
      .from("profiles")
      .update({
        role,
      })
      .eq("id", id);

    if (error) {
      console.error(error);
      return;
    }

    loadUsers();
  }

  useEffect(() => {
    loadUsers();
    loadCustomerCounts();
  }, []);

  return (
    <CRMLayout>
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">
          User Management
        </h1>

        <p className="text-slate-500">
          Manage CRM users and roles
        </p>
      </div>

      {/* CREATE USER */}

      <div
        className="
          bg-white
          rounded-3xl
          border
          border-slate-200
          p-8
          mb-8
        "
      >
        <h2 className="text-2xl font-semibold mb-6">
          Create User
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            value={fullName}
            onChange={(e) =>
              setFullName(
                e.target.value
              )
            }
            placeholder="Full Name"
            className="
              h-12
              rounded-2xl
              border
              border-slate-200
              px-4
            "
          />

          <input
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            placeholder="Email"
            className="
              h-12
              rounded-2xl
              border
              border-slate-200
              px-4
            "
          />

          <input
            type="password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            placeholder="Password"
            className="
              h-12
              rounded-2xl
              border
              border-slate-200
              px-4
            "
          />

          <select
            value={newRole}
            onChange={(e) =>
              setNewRole(
                e.target.value
              )
            }
            className="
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

        <button
          onClick={createUser}
          className="
            mt-6
            h-12
            px-8
            rounded-2xl
            bg-indigo-600
            hover:bg-indigo-700
            text-white
            font-medium
          "
        >
          Create User
        </button>
      </div>

      {/* USERS TABLE */}

      <div
        className="
          bg-white
          rounded-3xl
          border
          border-slate-200
          overflow-hidden
        "
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead
              className="
                bg-slate-50
                border-b
                border-slate-200
              "
            >
              <tr>
                <th className="text-left p-6">
                  Name
                </th>

                <th className="text-left p-6">
                  Email
                </th>

                <th className="text-left p-6">
                  Role
                </th>

                <th className="text-left p-6">
                  Customers
                </th>
              </tr>
            </thead>

            <tbody>
              {profiles.map((profile) => (
                <tr
                  key={profile.id}
                  className="
                    border-b
                    border-slate-100
                  "
                >
<td className="p-6">
 <Link
  href={`/admin/users/${profile.id}`}
    className="
      font-semibold
      text-lg
      hover:text-indigo-600
    "
  >
    {profile.full_name ||
      "Unnamed User"}
  </Link>
</td>

                  <td className="p-6">
                    {profile.email}
                  </td>

                  <td className="p-6">
                    <select
                      value={
                        profile.role ||
                        "sales"
                      }
                      onChange={(e) =>
                        updateRole(
                          profile.id,
                          e.target.value
                        )
                      }
                      className="
                        h-11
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
                  </td>

                  <td className="p-6">
                    <div
                      className="
                        inline-flex
                        items-center
                        justify-center
                        min-w-[60px]
                        px-3
                        py-2
                        rounded-xl
                        bg-indigo-50
                        text-indigo-700
                        font-semibold
                      "
                    >
                      {customerCounts[
                        profile.full_name
                      ] || 0}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </CRMLayout>
  );
}

