

"use client";



import { useEffect, useState } from "react";

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
} from "recharts";

import { CRMLayout } from "../../components/layout/crm-layout";

import { supabase } from "../../lib/auth";

const COLORS = [
  "#6366f1",
  "#22c55e",
  "#f97316",
  "#ef4444",
  "#0ea5e9",
];
const SALES_COLORS = [
  "#6366f1",
  "#22c55e",
  "#f97316",
  "#ef4444",
  "#0ea5e9",
  "#8b5cf6",
  "#14b8a6",
  "#eab308",
];

export default function AnalyticsPage() {

  const [pipelineData, setPipelineData] =
    useState<any[]>([]);

  const [reminderStats, setReminderStats] =
    useState<any[]>([]);

    const [salesStats, setSalesStats] =
  useState<any[]>([]);

  const [stats, setStats] =
    useState({
      totalDeals: 0,
      wonDeals: 0,
      lostDeals: 0,
      conversionRate: 0,
    });

  async function loadAnalytics() {
    const { data, error } =
      await supabase
        .from("customers")
        .select("*");

    if (error) {
      console.error(error);
      return;
    }

    const customers = data || [];

    const salesMap:
  Record<string, number> = {};

customers.forEach(
  (customer: any) => {
    if (!customer.assigned_to)
      return;

    salesMap[
      customer.assigned_to
    ] =
      (salesMap[
        customer.assigned_to
      ] || 0) + 1;
  }
);

setSalesStats(
  Object.entries(
    salesMap
  ).map(
    ([name, value]) => ({
      name,
      value,
    })
  )
);

const groupedStages = [
  "Lead",
  "Contacted",
  "Qualified",
  "Offer",
  "Negotiation",
  "Won",
  "Lost",
].map((stage) => ({
  name: stage,
  value: customers.filter(
    (c) =>
      c.pipeline_stage === stage
  ).length,
}));

    setPipelineData(groupedStages);

    const wonDeals =
      customers.filter(
        (c) =>
          c.pipeline_stage === "Won"
      ).length;

    const lostDeals =
      customers.filter(
        (c) =>
          c.pipeline_stage === "Lost"
      ).length;

    const totalDeals =
      customers.length;

    setStats({
      totalDeals,
      wonDeals,
      lostDeals,
  conversionRate:
  wonDeals + lostDeals > 0
    ? Math.round(
        (wonDeals /
          (wonDeals + lostDeals)) *
          100
      )
    : 0,
    });

    const remindersResponse =
      await supabase
        .from("reminders")
        .select("*");

    const reminders =
      remindersResponse.data || [];

    setReminderStats([
      {
        name: "Pending",
        value: reminders.filter(
          (r) => !r.completed
        ).length,
      },
      {
        name: "Completed",
        value: reminders.filter(
          (r) => r.completed
        ).length,
      },
    ]);
  }

  useEffect(() => {
    loadAnalytics();
  }, []);

  return (
    <CRMLayout>
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">
          Analytics
        </h1>

        <p className="text-slate-500">
          Sales and performance overview
        </p>
      </div>

      {/* STATS */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
        <div className="bg-white rounded-3xl border border-slate-200 p-7">
          <p className="text-slate-500 mb-3">
            Total Deals
          </p>

          <h2 className="text-4xl font-bold">
            {stats.totalDeals}
          </h2>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-7">
          <p className="text-slate-500 mb-3">
            Won Deals
          </p>

          <h2 className="text-4xl font-bold text-green-600">
            {stats.wonDeals}
          </h2>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-7">
          <p className="text-slate-500 mb-3">
            Lost Deals
          </p>

          <h2 className="text-4xl font-bold text-red-600">
            {stats.lostDeals}
          </h2>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-7">
          <p className="text-slate-500 mb-3">
            Conversion Rate
          </p>

          <h2 className="text-4xl font-bold text-indigo-600">
            {stats.conversionRate}%
          </h2>
        </div>
      </div>

      {/* CHARTS */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl border border-slate-200 p-8">
          <h2 className="text-2xl font-semibold mb-8">
            Pipeline Distribution
          </h2>

          <div className="w-full h-[400px] min-h-[400px]">

<PieChart
  width={500}
  height={400}
>
  <Pie
    data={pipelineData}
    dataKey="value"
    outerRadius={140}
  >
    {pipelineData.map(
      (_, index) => (
        <Cell
          key={index}
          fill={
            COLORS[
              index %
                COLORS.length
            ]
          }
        />
      )
    )}
  </Pie>

  <Tooltip />
</PieChart>

          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-8">
          <h2 className="text-2xl font-semibold mb-8">
            Reminder Completion
          </h2>

          <div className="w-full h-[400px] min-h-[400px]">

             <BarChart
  width={500}
  height={400}
  data={reminderStats}
>
  <XAxis dataKey="name" />

  <Tooltip />

<Bar
  dataKey="value"
  radius={[12, 12, 0, 0]}
>
  {salesStats.map(
    (_, index) => (
      <Cell
        key={index}
        fill={
          SALES_COLORS[
            index %
              SALES_COLORS.length
          ]
        }
      />
    )
  )}
</Bar>
</BarChart>
  
          </div>
        </div>
      </div>

      <div className="mt-6">
  <div
    className="
      bg-white
      rounded-3xl
      border
      border-slate-200
      p-8
    "
  >
    <h2 className="text-2xl font-semibold mb-8">
      Top Sales Performance
    </h2>

    <div
      style={{
        width: "100%",
        height: "400px",
      }}
    >
      <BarChart
        width={900}
        height={400}
        data={salesStats}
      >
        <XAxis dataKey="name" />

        <Tooltip />

<Bar
  dataKey="value"
  radius={[12, 12, 0, 0]}
>
  {salesStats.map(
    (_, index) => (
      <Cell
        key={index}
        fill={
          SALES_COLORS[
            index %
              SALES_COLORS.length
          ]
        }
      />
    )
  )}
</Bar>
      </BarChart>
    </div>
  </div>
</div>

    </CRMLayout>
  );

}