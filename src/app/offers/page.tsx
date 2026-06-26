"use client";

import { useEffect, useMemo, useState } from "react";

import { CRMLayout } from "../../components/layout/crm-layout";
import { supabase } from "../../lib/auth";

import OfferStats from "../../components/offers/offer-stats";
import OfferForm from "../../components/offers/offer-form";
import OffersTable from "../../components/offers/offers-table";

import { Offer } from "../../components/offers/offer-types";

export default function OffersPage() {
  const [offers, setOffers] =
    useState<Offer[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [customerFilter, setCustomerFilter] =
    useState("All");

  async function loadOffers() {
    setLoading(true);

    const { data, error } =
      await supabase
        .from("offers")
        .select(`
          *,
          customers(
            id,
            company_name
          )
        `)
        .order("created_at", {
          ascending: false,
        });

    if (error) {
      console.error(error);
      setLoading(false);
      return;
    }

    setOffers(data ?? []);

    setLoading(false);
  }

  useEffect(() => {
    loadOffers();
  }, []);

  const filteredOffers =
    useMemo(() => {
      return offers.filter(
        (offer) => {
          const searchMatch =
            offer.title
              .toLowerCase()
              .includes(
                search.toLowerCase()
              ) ||
            (
              offer.customers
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
              : offer.status ===
                statusFilter;

          const customerMatch =
            customerFilter ===
            "All"
              ? true
              : offer.customer_id ===
                customerFilter;

          return (
            searchMatch &&
            statusMatch &&
            customerMatch
          );
        }
      );
    }, [
      offers,
      search,
      statusFilter,
      customerFilter,
    ]);

  const customerOptions =
    Array.from(
      new Map(
        offers.map((offer) => [
          offer.customer_id,
          offer.customers
            ?.company_name,
        ])
      ).entries()
    );

  return (
    <CRMLayout>
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-3">
            Offers
          </h1>

          <p className="text-slate-500">
            Manage customer offers
          </p>
        </div>
      </div>

      <OfferStats
        offers={offers}
      />

      <OfferForm
        onCreated={loadOffers}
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          <input
            placeholder="Search offers..."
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
            value={
              statusFilter
            }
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

          <select
            value={
              customerFilter
            }
            onChange={(e) =>
              setCustomerFilter(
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
              All Customers
            </option>

            {customerOptions.map(
              (
                [
                  id,
                  company,
                ]
              ) => (
                <option
                  key={id}
                  value={id}
                >
                  {company}
                </option>
              )
            )}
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
            text-slate-500
          "
        >
          Loading offers...
        </div>
      ) : (
        <>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-slate-500">
              Showing{" "}
              <span className="font-semibold">
                {filteredOffers.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold">
                {offers.length}
              </span>{" "}
              offers
            </p>
          </div>

          <OffersTable
            offers={filteredOffers}
          />
        </>
      )}
    </CRMLayout>
  );
}