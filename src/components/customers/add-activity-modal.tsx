"use client";

import { useState } from "react";

import { supabase } from "../../lib/auth";

interface AddActivityModalProps {
  customerId: string;
  onSuccess: () => void;
}

export function AddActivityModal({
  customerId,
  onSuccess,
}: AddActivityModalProps) {
  const [open, setOpen] = useState(false);

  const [type, setType] =
    useState("call");

  const [title, setTitle] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function handleCreate() {
    setLoading(true);

    const { error } = await supabase
      .from("activities")
      .insert({
        customer_id: customerId,
        type,
        title,
        description,
      });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    setOpen(false);

    setTitle("");
    setDescription("");

    onSuccess();
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="
          px-6 py-3
          rounded-2xl
          bg-indigo-600
          hover:bg-indigo-700
          text-white
          font-medium
        "
      >
        Add Activity
      </button>

      {open && (
        <div
          className="
            fixed inset-0
            bg-black/40
            flex items-center justify-center
            z-50
          "
        >
          <div
            className="
              bg-white
              w-full
              max-w-xl
              rounded-3xl
              p-8
            "
          >
            <h2 className="text-3xl font-bold mb-6">
              Add Activity
            </h2>

            <div className="space-y-5">
              <select
                value={type}
                onChange={(e) =>
                  setType(e.target.value)
                }
                className="
                  w-full
                  h-14
                  rounded-2xl
                  border
                  border-slate-200
                  px-5
                  outline-none
                "
              >
                <option value="call">
                  Call
                </option>

                <option value="email">
                  Email
                </option>

                <option value="meeting">
                  Meeting
                </option>

                <option value="follow_up">
                  Follow Up
                </option>
              </select>

              <input
                placeholder="Activity title"
                value={title}
                onChange={(e) =>
                  setTitle(e.target.value)
                }
                className="
                  w-full
                  h-14
                  rounded-2xl
                  border
                  border-slate-200
                  px-5
                  outline-none
                "
              />

              <textarea
                placeholder="Description"
                value={description}
                onChange={(e) =>
                  setDescription(
                    e.target.value
                  )
                }
                className="
                  w-full
                  h-40
                  rounded-2xl
                  border
                  border-slate-200
                  px-5 py-4
                  outline-none
                  resize-none
                "
              />
            </div>

            <div className="flex justify-end gap-4 mt-8">
              <button
                onClick={() => setOpen(false)}
                className="
                  px-6 py-3
                  rounded-2xl
                  border
                  border-slate-200
                "
              >
                Cancel
              </button>

              <button
                onClick={handleCreate}
                disabled={loading}
                className="
                  px-6 py-3
                  rounded-2xl
                  bg-indigo-600
                  hover:bg-indigo-700
                  text-white
                  font-medium
                "
              >
                {loading
                  ? "Saving..."
                  : "Save Activity"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}