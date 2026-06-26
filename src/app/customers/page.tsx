"use client";

import { useAuth } from "../../hooks/useAuth";
import { useCustomers } from "../../hooks/useCustomers";

import { CustomerService } from "../../services/customers.service";

import { useEffect, useState } from "react";

import Link from "next/link";

import { Plus } from "lucide-react";

import { CRMLayout } from "../../components/layout/crm-layout";

import { supabase } from "../../lib/auth";

type Customer = {
  id: string;

  company_name: string;

  market: string;

  category: string;

  status: string;

  pipeline_stage?: string;

  assigned_to?: string;

  owner_user_id?: string;
};

export default function CustomersPage() {
  const [customers, setCustomers] =
    useState<Customer[]>([]);

  const [user, setUser] =
    useState<any>(null);

  const [profile, setProfile] =
    useState<any>(null);

  const [companyName, setCompanyName] =
    useState("");

  const [market, setMarket] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [status, setStatus] =
    useState("");

  async function loadProfile(
    userId: string
  ) {
    const { data, error } =
      await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

    if (error) {
      console.error(error);
      return;
    }

    setProfile(data);
  }

  async function loadUser() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    setUser(user);

    if (user) {
      loadProfile(user.id);
    }
  }

  async function loadCustomers() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data: profileData } =
      await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

    let query = supabase
      .from("customers")
      .select("*");

   if (
  profileData?.role === "sales"
) {
  query = query.eq(
    "owner_user_id",
    user.id
  );
}

    const { data, error } =
      await query.order("created_at", {
        ascending: false,
      });

    if (error) {
      console.error(error);
      return;
    }

    setCustomers(data || []);
  }

  async function addCustomer() {
    if (!companyName) return;

    const { error } = await supabase
      .from("customers")
      .insert({
        company_name: companyName,

        market,

        category,

        status,

        pipeline_stage: "Lead",

        owner_user_id: user?.id,
      });

    if (error) {
      console.error(error);
      return;
    }

    setCompanyName("");

    setMarket("");

    setCategory("");

    setStatus("");

    loadCustomers();
  }

  useEffect(() => {
    loadUser();

    loadCustomers();
  }, []);

  return (
    <CRMLayout>
      {/* HEADER */}

      <div
        className="
          flex
          flex-col
          lg:flex-row
          lg:items-center
          lg:justify-between
          gap-6
          mb-10
        "
      >
        <div>
          <h1 className="text-4xl font-bold mb-3">
            Customers
          </h1>

          <p className="text-slate-500">
            Manage all customer accounts
          </p>
        </div>
      </div>

      {/* ADD CUSTOMER */}

      <div
        className="
          bg-white
          rounded-3xl
          border
          border-slate-200
          p-8
          mb-10
        "
      >
        <div className="flex items-center gap-3 mb-6">
          <div
            className="
              w-12
              h-12
              rounded-2xl
              bg-indigo-100
              flex
              items-center
              justify-center
            "
          >
            <Plus
              className="text-indigo-600"
              size={22}
            />
          </div>

          <div>
            <h2 className="text-2xl font-semibold">
              Add Customer
            </h2>

            <p className="text-slate-500">
              Create a new customer profile
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          <input
            value={companyName}
            onChange={(e) =>
              setCompanyName(
                e.target.value
              )
            }
            placeholder="Company Name"
            className="
              h-14
              rounded-2xl
              border
              border-slate-200
              px-5
              outline-none
            "
          />

          <input
            value={market}
            onChange={(e) =>
              setMarket(e.target.value)
            }
            placeholder="Market"
            className="
              h-14
              rounded-2xl
              border
              border-slate-200
              px-5
              outline-none
            "
          />

          <input
            value={category}
            onChange={(e) =>
              setCategory(
                e.target.value
              )
            }
            placeholder="Category"
            className="
              h-14
              rounded-2xl
              border
              border-slate-200
              px-5
              outline-none
            "
          />

          <input
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
            placeholder="Status"
            className="
              h-14
              rounded-2xl
              border
              border-slate-200
              px-5
              outline-none
            "
          />
        </div>

        <button
          onClick={addCustomer}
          className="
            mt-6
            h-14
            px-8
            rounded-2xl
            bg-indigo-600
            hover:bg-indigo-700
            text-white
            font-medium
          "
        >
          Add Customer
        </button>
      </div>

      {/* CUSTOMER LIST */}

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
                <th className="text-left p-6 font-semibold">
                  Company
                </th>

                <th className="text-left p-6 font-semibold">
                  Market
                </th>

                <th className="text-left p-6 font-semibold">
                  Category
                </th>

                <th className="text-left p-6 font-semibold">
                  Status
                </th>

                <th className="text-left p-6 font-semibold">
                  Pipeline
                </th>

                <th className="text-left p-6 font-semibold">
                  Assigned
                </th>
              </tr>
            </thead>

            <tbody>
              {customers.map((customer) => (
                <tr
                  key={customer.id}
                  className="
                    border-b
                    border-slate-100
                    hover:bg-slate-50
                    transition-all
                  "
                >
                  <td className="p-6">
                    <Link
                      href={`/customers/${customer.id}`}
                      className="
                        font-semibold
                        text-lg
                        hover:text-indigo-600
                      "
                    >
                      {customer.company_name}
                    </Link>
                  </td>

                  <td className="p-6 text-slate-600">
                    {customer.market}
                  </td>

                  <td className="p-6">
                    <div
                      className="
                        inline-flex
                        px-3
                        py-1
                        rounded-xl
                        bg-indigo-100
                        text-indigo-700
                        text-sm
                        font-medium
                      "
                    >
                      {customer.category}
                    </div>
                  </td>

                  <td className="p-6 text-slate-600">
                    {customer.status}
                  </td>

                  <td className="p-6">
                    <div
                      className="
                        inline-flex
                        px-3
                        py-1
                        rounded-xl
                        bg-slate-100
                        text-slate-700
                        text-sm
                        font-medium
                      "
                    >
                      {customer.pipeline_stage ||
                        "Lead"}
                    </div>
                  </td>

                  <td className="p-6 text-slate-600">
                    {customer.assigned_to ||
                      "-"}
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