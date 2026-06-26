"use client";

import AppInput from "../ui/app-input";
import AppButton from "../ui/app-button";

type Props = {
  search: string;
  onSearchChange: (value: string) => void;

  status: string;
  onStatusChange: (value: string) => void;

  market: string;
  onMarketChange: (value: string) => void;

  markets: string[];

  onNewCustomer?: () => void;
};

export default function CustomerToolbar({
  search,
  onSearchChange,

  status,
  onStatusChange,

  market,
  onMarketChange,

  markets,

  onNewCustomer,
}: Props) {
  return (
    <div
      className="
        bg-white
        rounded-3xl
        border
        border-slate-200
        p-6
        mb-8
      "
    >
      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-4
          gap-4
        "
      >
        <AppInput
          placeholder="Search customers..."
          value={search}
          onChange={(e) =>
            onSearchChange(e.target.value)
          }
        />

        <select
          value={status}
          onChange={(e) =>
            onStatusChange(e.target.value)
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

          <option value="Lead">
            Lead
          </option>

          <option value="Active">
            Active
          </option>

          <option value="Inactive">
            Inactive
          </option>
        </select>

        <select
          value={market}
          onChange={(e) =>
            onMarketChange(e.target.value)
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
            All Markets
          </option>

          {markets.map((item) => (
            <option
              key={item}
              value={item}
            >
              {item}
            </option>
          ))}
        </select>

        <AppButton
          fullWidth
          onClick={onNewCustomer}
        >
          + New Customer
        </AppButton>
      </div>
    </div>
  );
}