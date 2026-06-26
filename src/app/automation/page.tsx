"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import {
  AlertTriangle,
  Clock3,
} from "lucide-react";

import { CRMLayout } from "../../components/layout/crm-layout";

import { supabase } from "../../lib/auth";

export default function AutomationPage() {
  const [inactiveCustomers, setInactiveCustomers] =
    useState<any[]>([]);

  async function loadAutomation() {
    const { data, error } =
      await supabase
        .from("customers")
        .select("*");

    if (error) {
      console.error(error);
      return;
    }

    const customers = data || [];

    const remindersResponse =
      await supabase
        .from("reminders")
        .select("*");

    const reminders =
      remindersResponse.data || [];

    const inactive = customers.filter(
      (customer) => {
        const customerReminders =
          reminders.filter(
            (r) =>
              r.customer_id ===
              customer.id
          );

        if (
          customerReminders.length === 0
        ) {
          return true;
        }

        const latestReminder =
          customerReminders.sort(
            (a, b) =>
              new Date(
                b.created_at
              ).getTime() -
              new Date(
                a.created_at
              ).getTime()
          )[0];

        const daysSinceReminder =
          (
            Date.now() -
            new Date(
              latestReminder.created_at
            ).getTime()
          ) /
          (1000 * 60 * 60 * 24);

        return daysSinceReminder > 14;
      }
    );

    setInactiveCustomers(inactive);
  }

  useEffect(() => {
    loadAutomation();
  }, []);

  return (
    <CRMLayout>
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">
          Automation Center
        </h1>

        <p className="text-slate-500">
          Smart CRM follow-up detection
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-10">
        <div
          className="
            bg-white
            rounded-3xl
            border
            border-red-200
            p-7
          "
        >
          <div className="flex items-center justify-between mb-5">
            <div
              className="
                w-14
                h-14
                rounded-2xl
                bg-red-100
                flex
                items-center
                justify-center
              "
            >
              <AlertTriangle
                className="text-red-600"
                size={28}
              />
            </div>
          </div>

          <p className="text-slate-500 mb-3">
            Inactive Customers
          </p>

          <h2 className="text-4xl font-bold">
            {inactiveCustomers.length}
          </h2>
        </div>

        <div
          className="
            bg-white
            rounded-3xl
            border
            border-orange-200
            p-7
          "
        >
          <div className="flex items-center justify-between mb-5">
            <div
              className="
                w-14
                h-14
                rounded-2xl
                bg-orange-100
                flex
                items-center
                justify-center
              "
            >
              <Clock3
                className="text-orange-600"
                size={28}
              />
            </div>
          </div>

          <p className="text-slate-500 mb-3">
            Follow-Up Needed
          </p>

          <h2 className="text-4xl font-bold">
            {inactiveCustomers.length}
          </h2>
        </div>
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
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold">
            Customers Needing Attention
          </h2>
        </div>

        <div className="space-y-4">
          {inactiveCustomers.map(
            (customer) => (
              <Link
                key={customer.id}
                href={`/customers/${customer.id}`}
              >
                <div
                  className="
                    border
                    border-red-200
                    bg-red-50
                    rounded-2xl
                    p-5
                    hover:bg-red-100
                    transition-all
                  "
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-lg mb-2">
                        {
                          customer.company_name
                        }
                      </h3>

                      <p className="text-slate-500">
                        {
                          customer.market
                        }
                      </p>
                    </div>

                    <div
                      className="
                        px-4 py-2
                        rounded-xl
                        bg-red-100
                        text-red-700
                        text-sm
                        font-medium
                      "
                    >
                      Follow-up needed
                    </div>
                  </div>
                </div>
              </Link>
            )
          )}

          {inactiveCustomers.length ===
            0 && (
            <div className="text-center py-14 text-slate-400">
              No inactive customers
            </div>
          )}
        </div>
      </div>
    </CRMLayout>
  );
}