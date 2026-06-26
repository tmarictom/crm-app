"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/auth";

type Customer = {
  id: string;
  company_name: string;
};

type Props = {
  onCreated: () => void;
};

export default function ReminderForm({
  onCreated,
}: Props) {
  const [customers, setCustomers] =
    useState<Customer[]>([]);

  const [customerId, setCustomerId] =
    useState("");

  const [title, setTitle] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [type, setType] =
    useState("Task");

  const [status, setStatus] =
    useState("Pending");

  const [dueDate, setDueDate] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    loadCustomers();
  }, []);

  async function loadCustomers() {
    const { data, error } =
      await supabase
        .from("customers")
        .select("id, company_name")
        .order("company_name");

    if (error) {
      console.error(error);
      return;
    }

    setCustomers(data || []);
  }

  async function createReminder() {
    if (!customerId) {
      alert("Select customer");
      return;
    }

    if (!title.trim()) {
      alert("Enter reminder title");
      return;
    }

    if (!dueDate) {
      alert("Select due date");
      return;
    }

    setLoading(true);

    const { error } =
      await supabase
        .from("reminders")
        .insert({
          customer_id: customerId,
          title,
          description,
          reminder_type: type,
          status,
          due_date: dueDate,
          completed: false,
        });

    setLoading(false);

    if (error) {
      console.error(error);
      alert(error.message);
      return;
    }

    setCustomerId("");
    setTitle("");
    setDescription("");
    setType("Task");
    setStatus("Pending");
    setDueDate("");

    onCreated();

    alert("Reminder created.");
  }

  return (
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
      <h2 className="text-2xl font-bold mb-8">
        Create Reminder
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        <div>
          <label className="block mb-2 font-medium">
            Customer
          </label>

          <select
            value={customerId}
            onChange={(e) =>
              setCustomerId(
                e.target.value
              )
            }
            className="w-full h-12 rounded-2xl border border-slate-200 px-4 bg-white"
          >
            <option value="">
              Select customer
            </option>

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
              setType(
                e.target.value
              )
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
              setTitle(
                e.target.value
              )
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
              setDueDate(
                e.target.value
              )
            }
            className="w-full h-12 rounded-2xl border border-slate-200 px-4"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block mb-2 font-medium">
            Description
          </label>

          <textarea
            rows={5}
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

      <button
        onClick={createReminder}
        disabled={loading}
        className="
          mt-8
          h-12
          px-8
          rounded-2xl
          bg-indigo-600
          hover:bg-indigo-700
          disabled:bg-slate-400
          text-white
          font-medium
        "
      >
        {loading
          ? "Creating..."
          : "Create Reminder"}
      </button>
    </div>
  );
}