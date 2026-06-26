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

export default function OfferForm({
  onCreated,
}: Props) {
  const [customers, setCustomers] =
    useState<Customer[]>([]);

  const [customerId, setCustomerId] =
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

  async function createOffer() {
    if (!customerId) {
      alert("Please select a customer.");
      return;
    }

    if (!title.trim()) {
      alert("Please enter offer title.");
      return;
    }

    if (!value || Number(value) <= 0) {
      alert("Please enter offer value.");
      return;
    }

    setLoading(true);

    // Generate next Offer Number
    const { count } =
      await supabase
        .from("offers")
        .select("*", {
          count: "exact",
          head: true,
        });

    const offerNumber =
      "OFF-" +
      String((count || 0) + 1).padStart(
        6,
        "0"
      );

    const { error } =
      await supabase
        .from("offers")
        .insert({
          offer_number:
            offerNumber,

          customer_id:
            customerId,

          title,

          platform,

          offer_link:
            offerLink,

          value:
            Number(value),

          status,
        });

    setLoading(false);

    if (error) {
      console.error(error);
      alert("Failed to create offer.");
      return;
    }

    setCustomerId("");
    setTitle("");
    setPlatform("");
    setOfferLink("");
    setValue("");
    setStatus("Draft");

    onCreated();

    alert("Offer created successfully.");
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
        Create Offer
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
            <option value="">
              Select customer
            </option>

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
            placeholder="Offer title"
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
            placeholder="Platform"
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
            placeholder="https://..."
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
            Offer Value (€)
          </label>

          <input
            type="number"
            value={value}
            onChange={(e) =>
              setValue(
                e.target.value
              )
            }
            placeholder="10000"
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
            <option value="Draft">
              Draft
            </option>

            <option value="Sent">
              Sent
            </option>

            <option value="Negotiation">
              Negotiation
            </option>

            <option value="Won">
              Won
            </option>

            <option value="Lost">
              Lost
            </option>
          </select>
        </div>

      </div>

      <button
        onClick={createOffer}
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
          : "Create Offer"}
      </button>
    </div>
  );
}