"use client";

import { useState } from "react";

import { supabase } from "../../lib/auth";

interface Props {
  customerId: string;
  onSuccess: () => void;
}

export function AddOfferModal({
  customerId,
  onSuccess,
}: Props) {
  const [open, setOpen] = useState(false);

  const [title, setTitle] =
    useState("");

  const [platform, setPlatform] =
    useState("");

  const [offerLink, setOfferLink] =
    useState("");

  const [value, setValue] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function handleCreate() {
    setLoading(true);

    const { error } = await supabase
      .from("offers")
      .insert({
        customer_id: customerId,
        title,
        platform,
        offer_link: offerLink,
        value: Number(value),
      });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    setOpen(false);

    setTitle("");
    setPlatform("");
    setOfferLink("");
    setValue("");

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
        Add Offer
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
              Add Offer
            </h2>

            <div className="space-y-5">
              <input
                placeholder="Offer title"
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

              <input
                placeholder="Platform (Teams / Galileo)"
                value={platform}
                onChange={(e) =>
                  setPlatform(e.target.value)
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
                placeholder="Offer link"
                value={offerLink}
                onChange={(e) =>
                  setOfferLink(e.target.value)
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
                placeholder="Offer value (€)"
                value={value}
                onChange={(e) =>
                  setValue(e.target.value)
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
                  : "Save Offer"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}