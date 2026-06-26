"use client";

import { useEffect, useMemo, useState } from "react";

import { CRMLayout } from "../../components/layout/crm-layout";
import { supabase } from "../../lib/auth";

import ReminderStats from "../../components/reminders/reminder-stats";
import ReminderForm from "../../components/reminders/reminder-form";
import RemindersTable from "../../components/reminders/reminders-table";

import { Reminder } from "../../components/reminders/reminder-types";

export default function RemindersPage() {
  const [reminders, setReminders] =
    useState<Reminder[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  async function loadReminders() {
    setLoading(true);

    const { data, error } =
      await supabase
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

    if (error) {
      console.error(error);
      setLoading(false);
      return;
    }

    setReminders(data ?? []);

    setLoading(false);
  }

  useEffect(() => {
    loadReminders();
  }, []);

  const filteredReminders =
    useMemo(() => {
      return reminders.filter(
        (reminder) => {
          const searchMatch =
            reminder.title
              .toLowerCase()
              .includes(
                search.toLowerCase()
              ) ||
            (
              reminder.customers
                ?.company_name || ""
            )
              .toLowerCase()
              .includes(
                search.toLowerCase()
              );

          const statusMatch =
            statusFilter ===
            "All"
              ? true
              : reminder.status ===
                statusFilter;

          return (
            searchMatch &&
            statusMatch
          );
        }
      );
    }, [
      reminders,
      search,
      statusFilter,
    ]);

  return (
    <CRMLayout>

      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">
          Reminders
        </h1>

        <p className="text-slate-500">
          Manage reminders and activities
        </p>
      </div>

      <ReminderStats
        reminders={reminders}
      />

      <ReminderForm
        onCreated={loadReminders}
      />

      <div
        className="
          bg-white
          rounded-3xl
          border
          border-slate-200
          p-6
          mb-6
        "
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <input
            placeholder="Search reminders..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="
              h-12
              rounded-2xl
              border
              border-slate-200
              px-4
            "
          />

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(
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
            <option value="All">
              All Statuses
            </option>

            <option value="Pending">
              Pending
            </option>

            <option value="Completed">
              Completed
            </option>

            <option value="Cancelled">
              Cancelled
            </option>

          </select>

        </div>
      </div>

      {loading ? (

        <div
          className="
            bg-white
            rounded-3xl
            border
            border-slate-200
            p-12
            text-center
          "
        >
          Loading reminders...
        </div>

      ) : (

        <RemindersTable
          reminders={filteredReminders}
          onRefresh={loadReminders}
        />

      )}

    </CRMLayout>
  );
}