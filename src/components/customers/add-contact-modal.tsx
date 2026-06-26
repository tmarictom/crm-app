"use client";

import { useState } from "react";

import { supabase } from "../../lib/auth";

interface Props {
  customerId: string;
  onSuccess: () => void;
}

export function AddContactModal({
  customerId,
  onSuccess,
}: Props) {
  const [open, setOpen] = useState(false);

  const [fullName, setFullName] =
    useState("");

  const [position, setPosition] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [notes, setNotes] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function handleCreate() {
    setLoading(true);

    const { error } = await supabase
      .from("customer_contacts")
      .insert({
        customer_id: customerId,
        full_name: fullName,
        position,
        email,
        phone,
        notes,
      });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    setOpen(false);

    setFullName("");
    setPosition("");
    setEmail("");
    setPhone("");
    setNotes("");

    onSuccess();
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="
          px-6 py-3
          rounded-2xl
          border
          border-slate-200
          hover:bg-slate-50
          font-medium
        "
      >
        Add Contact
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
              Add Contact
            </h2>

            <div className="space-y-5">
              <input
                placeholder="Full name"
                value={fullName}
                onChange={(e) =>
                  setFullName(e.target.value)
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

              <input
                placeholder="Position"
                value={position}
                onChange={(e) =>
                  setPosition(e.target.value)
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

              <input
                placeholder="Email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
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

              <input
                placeholder="Phone"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value)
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
                placeholder="Notes"
                value={notes}
                onChange={(e) =>
                  setNotes(e.target.value)
                }
                className="
                  w-full
                  h-32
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
                  : "Save Contact"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}