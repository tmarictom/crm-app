"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import { CRMLayout } from "../../../components/layout/crm-layout";
import { supabase } from "../../../lib/auth";

type Customer = {
  id: string;
  company_name: string;
};

export default function OfferDetailsPage() {
  const params = useParams();

  const [loading, setLoading] =
    useState(true);

  const [customers, setCustomers] =
    useState<Customer[]>([]);

  const [customerId, setCustomerId] =
    useState("");

  const [offerNumber, setOfferNumber] =
    useState("");

  const [title, setTitle] =
    useState("");

  const [platform, setPlatform] =
    useState("");

  const [offerLink, setOfferLink] =
    useState("");

  const [value, setValue] =
    useState("");

  const [status, setStatus] =
    useState("Draft");

  const [notes, setNotes] =
    useState("");

  async function loadCustomers() {
    const { data } =
      await supabase
        .from("customers")
        .select("id, company_name")
        .order("company_name");

    setCustomers(data || []);
  }

  async function loadOffer() {

    const { data, error } =
      await supabase
        .from("offers")
        .select("*")
        .eq("id", params.id)
        .single();

    if (error) {
      console.error(error);
      return;
    }

    setCustomerId(
      data.customer_id || ""
    );

    setOfferNumber(
      data.offer_number || ""
    );

    setTitle(
      data.title || ""
    );

    setPlatform(
      data.platform || ""
    );

    setOfferLink(
      data.offer_link || ""
    );

    setValue(
      String(data.value || "")
    );

    setStatus(
      data.status || "Draft"
    );

    setNotes(
      data.notes || ""
    );

    setLoading(false);
  }

  async function saveOffer() {

    const { error } =
      await supabase
        .from("offers")
        .update({

          customer_id:
            customerId,

          offer_number:
            offerNumber,

          title,

          platform,

          offer_link:
            offerLink,

          value:
            Number(value),

          status,

          notes,

        })
        .eq("id", params.id);

    if (error) {

      console.error(error);

      alert(
        "Failed to save offer"
      );

      return;

    }

    alert(
      "Offer updated successfully"
    );
  }

  useEffect(() => {

    loadCustomers();

    loadOffer();

  }, []);

    if (loading) {
    return (
      <CRMLayout>
        <div className="p-10 text-center">
          Loading offer...
        </div>
      </CRMLayout>
    );
  }

  async function deleteOffer() {
  const confirmed = window.confirm(
    "Are you sure you want to delete this offer?"
  );

  if (!confirmed) return;

  const { error } = await supabase
    .from("offers")
    .delete()
    .eq("id", params.id);

  if (error) {
    console.error(error);
    alert("Failed to delete offer.");
    return;
  }

  alert("Offer deleted successfully.");

  window.location.href = "/offers";
}

  return (
    <CRMLayout>
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">
          Offer Details
        </h1>

        <p className="text-slate-500">
          Manage customer offer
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
              Offer Number
            </label>

            <input
              value={offerNumber}
              onChange={(e) =>
                setOfferNumber(
                  e.target.value
                )
              }
              className="
                w-full
                h-12
                rounded-2xl
                border
                border-slate-200
                px-4
              "
            />
          </div>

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
              className="
                w-full
                h-12
                rounded-2xl
                border
                border-slate-200
                px-4
                bg-white
              "
            >
              {customers.map(
                (customer) => (
                  <option
                    key={customer.id}
                    value={customer.id}
                  >
                    {customer.company_name}
                  </option>
                )
              )}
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
              className="
                w-full
                h-12
                rounded-2xl
                border
                border-slate-200
                px-4
              "
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Platform
            </label>

            <input
              value={platform}
              onChange={(e) =>
                setPlatform(
                  e.target.value
                )
              }
              className="
                w-full
                h-12
                rounded-2xl
                border
                border-slate-200
                px-4
              "
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Offer Link
            </label>

            <input
              value={offerLink}
              onChange={(e) =>
                setOfferLink(
                  e.target.value
                )
              }
              className="
                w-full
                h-12
                rounded-2xl
                border
                border-slate-200
                px-4
              "
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Value (€)
            </label>

            <input
              type="number"
              value={value}
              onChange={(e) =>
                setValue(
                  e.target.value
                )
              }
              className="
                w-full
                h-12
                rounded-2xl
                border
                border-slate-200
                px-4
              "
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Status
            </label>

            <select
              value={status}
              onChange={(e) =>
                setStatus(
                  e.target.value
                )
              }
              className="
                w-full
                h-12
                rounded-2xl
                border
                border-slate-200
                px-4
                bg-white
              "
            >
              <option>Draft</option>
              <option>Sent</option>
              <option>Negotiation</option>
              <option>Won</option>
              <option>Lost</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block mb-2 font-medium">
              Notes
            </label>

            <textarea
              rows={6}
              value={notes}
              onChange={(e) =>
                setNotes(
                  e.target.value
                )
              }
              className="
                w-full
                rounded-2xl
                border
                border-slate-200
                p-4
              "
            />
          </div>

        </div>

<div className="flex gap-4 mt-8">

  <button
    onClick={saveOffer}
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
    onClick={deleteOffer}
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
    Delete Offer
  </button>

</div>

      </div>

    </CRMLayout>
  );
}