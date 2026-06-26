"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import { CRMLayout } from "../../../components/layout/crm-layout";
import { supabase } from "../../../lib/auth";

type Customer = {
  id: string;
  company_name: string;
};

export default function ReminderDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);

  const [customers, setCustomers] = useState<Customer[]>([]);

  const [customerId, setCustomerId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("Task");
  const [status, setStatus] = useState("Pending");
  const [dueDate, setDueDate] = useState("");
  const [completed, setCompleted] = useState(false);

  async function loadCustomers() {
    const { data } = await supabase
      .from("customers")
      .select("id, company_name")
      .order("company_name");

    setCustomers(data || []);
  }

  async function loadReminder() {
    const { data, error } = await supabase
      .from("reminders")
      .select("*")
      .eq("id", params.id)
      .single();

    if (error) {
      console.error(error);
      return;
    }

    setCustomerId(data.customer_id || "");
    setTitle(data.title || "");
    setDescription(data.description || "");
    setType(data.reminder_type || "Task");
    setStatus(data.status || "Pending");
    setCompleted(data.completed || false);

    if (data.due_date) {
      setDueDate(
        new Date(data.due_date)
          .toISOString()
          .slice(0, 16)
      );
    }

    setLoading(false);
  }

  async function saveReminder() {
    const { error } = await supabase
      .from("reminders")
      .update({
        customer_id: customerId,
        title,
        description,
        reminder_type: type,
        status,
        completed,
        due_date: dueDate,
      })
      .eq("id", params.id);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Reminder updated.");
  }

  async function deleteReminder() {
    if (
      !confirm(
        "Delete this reminder?"
      )
    )
      return;

    const { error } = await supabase
      .from("reminders")
      .delete()
      .eq("id", params.id);

    if (error) {
      alert(error.message);
      return;
    }

    router.push("/reminders");
  }

  useEffect(() => {
    loadCustomers();
    loadReminder();
  }, []);
    if (loading) {
    return (
      <CRMLayout>
        <div className="p-10 text-center">
          Loading reminder...
        </div>
      </CRMLayout>
    );
  }

  return (
    <CRMLayout>
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">
          Reminder Details
        </h1>

        <p className="text-slate-500">
          Manage reminder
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
              Customer
            </label>

            <select
              value={customerId}
              onChange={(e) =>
                setCustomerId(e.target.value)
              }
              className="w-full h-12 rounded-2xl border border-slate-200 px-4 bg-white"
            >
              {customers.map((customer) => (
                <option
                  key={customer.id}
                  value={customer.id}
                >
                  {customer.company_name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Reminder Type
            </label>

            <select
              value={type}
              onChange={(e) =>
                setType(e.target.value)
              }
              className="w-full h-12 rounded-2xl border border-slate-200 px-4 bg-white"
            >
              <option>Task</option>
              <option>Call</option>
              <option>Email</option>
              <option>Meeting</option>
              <option>Follow Up</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Title
            </label>

            <input
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              className="w-full h-12 rounded-2xl border border-slate-200 px-4"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Due Date
            </label>

            <input
              type="datetime-local"
              value={dueDate}
              onChange={(e) =>
                setDueDate(e.target.value)
              }
              className="w-full h-12 rounded-2xl border border-slate-200 px-4"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Status
            </label>

            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value)
              }
              className="w-full h-12 rounded-2xl border border-slate-200 px-4 bg-white"
            >
              <option>Pending</option>
              <option>Completed</option>
              <option>Cancelled</option>
            </select>
          </div>

          <div className="flex items-center gap-3 pt-8">
            <input
              id="completed"
              type="checkbox"
              checked={completed}
              onChange={(e) =>
                setCompleted(
                  e.target.checked
                )
              }
            />

            <label htmlFor="completed">
              Completed
            </label>
          </div>

          <div className="md:col-span-2">
            <label className="block mb-2 font-medium">
              Description
            </label>

            <textarea
              rows={6}
              value={description}
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
              }
              className="w-full rounded-2xl border border-slate-200 p-4"
            />
          </div>

        </div>

        <div className="flex gap-4 mt-8">

          <button
            onClick={saveReminder}
            className="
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

          <button
            onClick={deleteReminder}
            className="
              h-12
              px-8
              rounded-2xl
              bg-red-600
              hover:bg-red-700
              text-white
              font-medium
            "
          >
            Delete Reminder
          </button>

        </div>

      </div>

    </CRMLayout>
  );
}