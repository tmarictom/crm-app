"use client";

import { useEffect, useState } from "react";

import {
  Users,
  Bell,
  CheckCircle2,
  Briefcase,
  Plus,
} from "lucide-react";

import Link from "next/link";

import { CRMLayout } from "../../components/layout/crm-layout";

import { GlobalSearch } from "../../components/global-search";

import { NotificationCenter } from "../../components/notification-center";

import { supabase } from "../../lib/auth";

export default function DashboardPage() {
  const [customerCount, setCustomerCount] =
    useState(0);

  const [pendingReminders, setPendingReminders] =
    useState(0);

  const [completedReminders, setCompletedReminders] =
    useState(0);

  const [assignedCustomers, setAssignedCustomers] =
    useState(0);

  const [recentReminders, setRecentReminders] =
    useState<any[]>([]);

      const [offerCount, setOfferCount] =
    useState(0);

  const [offerValue, setOfferValue] =
    useState(0);

  const [topSales, setTopSales] =
    useState<
      {
        name: string;
        count: number;
      }[]
    >([]);

    const [conversionRate, setConversionRate] =
  useState(0);

const [wonCustomers, setWonCustomers] =
  useState(0);

const [lostCustomers, setLostCustomers] =
  useState(0);

  async function loadDashboard() {
    const customersResponse =
      await supabase
        .from("customers")
        .select("*");

    setCustomerCount(
      customersResponse.data?.length || 0
    );

    const remindersResponse =
      await supabase
        .from("reminders")
        .select("*");

    const reminders =
      remindersResponse.data || [];

    setPendingReminders(
      reminders.filter(
        (r) => !r.completed
      ).length
    );

    setCompletedReminders(
      reminders.filter(
        (r) => r.completed
      ).length
    );

    setRecentReminders(
      reminders.slice(0, 5)
    );

    setAssignedCustomers(
      customersResponse.data?.filter(
        (c) => c.assigned_to
      ).length || 0
    );

    const offersResponse =
  await supabase
    .from("offers")
    .select("*");

const offers =
  offersResponse.data || [];

setOfferCount(
  offers.filter(
    (o) =>
      o.status === "active"
  ).length
);

setOfferValue(
  offers.reduce(
    (
      total: number,
      offer: any
    ) =>
      total +
      Number(
        offer.value || 0
      ),
    0
  )
);

const salesMap:
  Record<string, number> = {};

(
  customersResponse.data || []
).forEach(
  (customer: any) => {
    if (!customer.assigned_to)
      return;

    salesMap[
      customer.assigned_to
    ] =
      (salesMap[
        customer.assigned_to
      ] || 0) + 1;
  }
);

setTopSales(
  Object.entries(
    salesMap
  )
    .map(
      ([name, count]) => ({
        name,
        count,
      })
    )
    .sort(
      (a, b) =>
        b.count - a.count
    )
    .slice(0, 5)
);

const customers =
  customersResponse.data || [];

const won =
  customers.filter(
    (c) =>
      c.pipeline_stage ===
      "Won"
  ).length;

const lost =
  customers.filter(
    (c) =>
      c.pipeline_stage ===
      "Lost"
  ).length;

setWonCustomers(won);

setLostCustomers(lost);

setConversionRate(
  won + lost > 0
    ? Math.round(
        (won /
          (won + lost)) *
          100
      )
    : 0
);
  }

  

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <CRMLayout>
      {/* HEADER */}

      <div
        className="
          flex
          flex-col
          xl:flex-row
          xl:items-center
          xl:justify-between
          gap-6
          mb-10
        "
      >
        <div>
          <h1 className="text-4xl font-bold mb-3">
            Dashboard
          </h1>

          <p className="text-slate-500">
            Welcome back to your CRM
          </p>
        </div>

        <div className="flex items-center gap-4">
          <GlobalSearch />

          <NotificationCenter />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-10">
  <div
    className="
      bg-white
      rounded-3xl
      border
      border-slate-200
      p-7
    "
  >
    <p className="text-slate-500 mb-3">
      Active Offers
    </p>

    <h2 className="text-4xl font-bold">
      {offerCount}
    </h2>
  </div>

  <div
    className="
      bg-white
      rounded-3xl
      border
      border-slate-200
      p-7
    "
  >
    <p className="text-slate-500 mb-3">
      Offer Value
    </p>

    <h2 className="text-4xl font-bold">
      €
      {offerValue.toLocaleString()}
    </h2>
  </div>

  <div
    className="
      bg-white
      rounded-3xl
      border
      border-slate-200
      p-7
    "
  >
    <p className="text-slate-500 mb-3">
      Completion Rate
    </p>

    <h2 className="text-4xl font-bold">
      {pendingReminders +
        completedReminders >
      0
        ? Math.round(
            (completedReminders /
              (pendingReminders +
                completedReminders)) *
              100
          )
        : 0}
      %
    </h2>
  </div>
</div>
<div
  className="
    bg-white
    rounded-3xl
    border
    border-slate-200
    p-7
  "
>
  <p className="text-slate-500 mb-3">
    Conversion Rate
  </p>

  <h2 className="text-4xl font-bold">
    {conversionRate}%
  </h2>
</div>

      {/* STATS */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
        <div
          className="
            bg-white
            rounded-3xl
            border
            border-slate-200
            p-7
          "
        >
          <div className="flex items-center justify-between mb-6">
            <div
              className="
                w-14
                h-14
                rounded-2xl
                bg-indigo-100
                flex
                items-center
                justify-center
              "
            >
              <Users
                className="text-indigo-600"
                size={28}
              />
            </div>

            <span className="text-sm text-slate-400">
              Customers
            </span>
          </div>

          <h2 className="text-4xl font-bold">
            {customerCount}
          </h2>
        </div>

        <div
          className="
            bg-white
            rounded-3xl
            border
            border-slate-200
            p-7
          "
        >
          <div className="flex items-center justify-between mb-6">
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
              <Bell
                className="text-orange-600"
                size={28}
              />
            </div>

            <span className="text-sm text-slate-400">
              Pending
            </span>
          </div>

          <h2 className="text-4xl font-bold">
            {pendingReminders}
          </h2>
        </div>

        <div
          className="
            bg-white
            rounded-3xl
            border
            border-slate-200
            p-7
          "
        >
          <div className="flex items-center justify-between mb-6">
            <div
              className="
                w-14
                h-14
                rounded-2xl
                bg-green-100
                flex
                items-center
                justify-center
              "
            >
              <CheckCircle2
                className="text-green-600"
                size={28}
              />
            </div>

            <span className="text-sm text-slate-400">
              Completed
            </span>
          </div>

          <h2 className="text-4xl font-bold">
            {completedReminders}
          </h2>
        </div>

        <div
          className="
            bg-white
            rounded-3xl
            border
            border-slate-200
            p-7
          "
        >
          <div className="flex items-center justify-between mb-6">
            <div
              className="
                w-14
                h-14
                rounded-2xl
                bg-blue-100
                flex
                items-center
                justify-center
              "
            >
              <Briefcase
                className="text-blue-600"
                size={28}
              />
            </div>

            <span className="text-sm text-slate-400">
              Assigned
            </span>
          </div>

          <h2 className="text-4xl font-bold">
            {assignedCustomers}
          </h2>
        </div>
      </div>

      {/* MAIN GRID */}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* QUICK ACTIONS */}

        <div
          className="
            bg-white
            rounded-3xl
            border
            border-slate-200
            p-8
          "
        >
          <h2 className="text-2xl font-semibold mb-6">
            Quick Actions
          </h2>

  <div className="space-y-4">

  <Link
    href="/customers"
    className="
      w-full
      h-14
      rounded-2xl
      bg-indigo-600
      hover:bg-indigo-700
      text-white
      font-medium
      flex
      items-center
      justify-center
      gap-3
    "
  >
    <Plus size={20} />
    Customers
  </Link>

  <Link
    href="/pipeline"
    className="
      w-full
      h-14
      rounded-2xl
      bg-orange-500
      hover:bg-orange-600
      text-white
      font-medium
      flex
      items-center
      justify-center
      gap-3
    "
  >
    <Plus size={20} />
    Pipeline
  </Link>

  <Link
    href="/admin/users"
    className="
      w-full
      h-14
      rounded-2xl
      bg-green-600
      hover:bg-green-700
      text-white
      font-medium
      flex
      items-center
      justify-center
      gap-3
    "
  >
    <Plus size={20} />
    Users
  </Link>

</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-10">
  <div
    className="
      bg-white
      rounded-3xl
      border
      border-slate-200
      p-7
    "
  >
    <p className="text-slate-500 mb-3">
      Active Offers
    </p>

    <h2 className="text-4xl font-bold">
      {offerCount}
    </h2>
  </div>

  <div
    className="
      bg-white
      rounded-3xl
      border
      border-slate-200
      p-7
    "
  >
    <p className="text-slate-500 mb-3">
      Offer Value
    </p>

    <h2 className="text-4xl font-bold">
      €
      {offerValue.toLocaleString()}
    </h2>
  </div>

  <div
    className="
      bg-white
      rounded-3xl
      border
      border-slate-200
      p-7
    "
  >
    <p className="text-slate-500 mb-3">
      Completion Rate
    </p>

    <h2 className="text-4xl font-bold">
      {pendingReminders +
        completedReminders >
      0
        ? Math.round(
            (completedReminders /
              (pendingReminders +
                completedReminders)) *
              100
          )
        : 0}
      %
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
    mb-6
  "
>
  <h2 className="text-2xl font-semibold mb-6">
    Top Sales Team
  </h2>

  <div className="space-y-4">
    {topSales.length === 0 ? (
      <p className="text-slate-500">
        No assigned customers yet
      </p>
    ) : (
      topSales.map(
        (sales, index) => (
          <div
            key={sales.name}
            className="
              flex
              items-center
              justify-between
              border
              border-slate-200
              rounded-2xl
              p-4
            "
          >
            <div className="flex items-center gap-4">
              <div
                className="
                  w-10
                  h-10
                  rounded-full
                  bg-indigo-100
                  flex
                  items-center
                  justify-center
                  font-bold
                  text-indigo-700
                "
              >
                {index + 1}
              </div>

              <div>
                <h3 className="font-semibold">
                  {sales.name}
                </h3>

                <p className="text-sm text-slate-500">
                  Assigned Customers
                </p>
              </div>
            </div>

            <div className="text-2xl font-bold">
              {sales.count}
            </div>
          </div>
        )
      )
    )}
  </div>
</div>

        {/* RECENT REMINDERS */}

        <div
          className="
            xl:col-span-2
            bg-white
            rounded-3xl
            border
            border-slate-200
            p-8
          "
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-semibold">
              Recent Reminders
            </h2>
          </div>

          <div className="space-y-4">
            {recentReminders.map(
              (reminder) => {
                const isOverdue =
                  new Date(
                    reminder.due_date
                  ) < new Date() &&
                  !reminder.completed;

                return (
                  <div
                    key={reminder.id}
                    className={`
                      border
                      rounded-2xl
                      p-5

                      ${
                        reminder.completed
                          ? "border-green-200 bg-green-50"
                          : isOverdue
                          ? "border-red-200 bg-red-50"
                          : "border-slate-200 bg-slate-50"
                      }
                    `}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3
                        className={`
                          font-semibold

                          ${
                            reminder.completed
                              ? "line-through text-slate-400"
                              : ""
                          }
                        `}
                      >
                        {reminder.title}
                      </h3>

                      <div className="flex gap-2">
                        {isOverdue && (
                          <div
                            className="
                              px-3 py-1
                              rounded-xl
                              bg-red-100
                              text-red-700
                              text-sm
                              font-medium
                            "
                          >
                            Overdue
                          </div>
                        )}

                        {reminder.completed && (
                          <div
                            className="
                              px-3 py-1
                              rounded-xl
                              bg-green-100
                              text-green-700
                              text-sm
                              font-medium
                            "
                          >
                            Completed
                          </div>
                        )}
                      </div>
                    </div>

                    <p className="text-slate-500">
                      {reminder.description}
                    </p>
                  </div>
                );
              }
            )}
          </div>
        </div>
      </div>
    </CRMLayout>
  );
}