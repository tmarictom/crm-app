"use client";

import AppStatCard from "../ui/app-stat-card";

import type { Customer } from "../../types";

import {
  getCustomerStats,
} from "./customer-utils";

type Props = {
  customers: Customer[];
};

export default function CustomerStats({
  customers,
}: Props) {

  const stats =
    getCustomerStats(customers);

  return (
    <div
      className="
        grid
        grid-cols-1
        md:grid-cols-2
        xl:grid-cols-4
        gap-6
        mb-8
      "
    >
      <AppStatCard
        title="Customers"
        value={stats.total}
        description="Total customers"
        variant="primary"
      />

      <AppStatCard
        title="Active"
        value={stats.active}
        description="Active customers"
        variant="success"
      />

      <AppStatCard
        title="Leads"
        value={stats.leads}
        description="Pipeline leads"
        variant="warning"
      />

      <AppStatCard
        title="Markets"
        value={stats.markets}
        description="Different markets"
        variant="info"
      />
    </div>
  );
}