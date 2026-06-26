"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { Search } from "lucide-react";

import { supabase } from "../lib/auth";

export function GlobalSearch() {
  const [query, setQuery] =
    useState("");

  const [results, setResults] =
    useState<any[]>([]);

  async function searchCustomers(
    value: string
  ) {
    if (!value) {
      setResults([]);
      return;
    }

    const { data, error } =
      await supabase
        .from("customers")
        .select("*")
        .ilike(
          "company_name",
          `%${value}%`
        )
        .limit(5);

    if (error) {
      console.error(error);
      return;
    }

    setResults(data || []);
  }

  useEffect(() => {
    const timeout = setTimeout(() => {
      searchCustomers(query);
    }, 300);

    return () =>
      clearTimeout(timeout);
  }, [query]);

  return (
    <div className="relative w-full max-w-xl">
      <div
        className="
          h-14
          rounded-2xl
          bg-white
          border
          border-slate-200
          flex
          items-center
          px-5
          gap-4
          shadow-sm
        "
      >
        <Search
          size={20}
          className="text-slate-400"
        />

        <input
          value={query}
          onChange={(e) =>
            setQuery(e.target.value)
          }
          placeholder="Search customers..."
          className="
            flex-1
            bg-transparent
            outline-none
          "
        />
      </div>

      {results.length > 0 && (
        <div
          className="
            absolute
            top-16
            left-0
            right-0
            bg-white
            border
            border-slate-200
            rounded-2xl
            shadow-xl
            overflow-hidden
            z-50
          "
        >
          {results.map((customer) => (
            <Link
              key={customer.id}
              href={`/customers/${customer.id}`}
              className="
                block
                p-4
                hover:bg-slate-50
                border-b
                border-slate-100
              "
            >
              <div className="font-medium">
                {customer.company_name}
              </div>

              <div className="text-sm text-slate-500">
                {customer.market}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}