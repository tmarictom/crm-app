"use client";

import {
  Building2,
  Calendar,
  Globe,
  Mail,
  Phone,
  Tag,
  User,
} from "lucide-react";

import AppCard from "../ui/app-card";
import AppCardContent from "../ui/app-card-content";

import type { Customer } from "../../types";

type Props = {
  customer: Customer;
};

function formatDate(date?: string) {
  if (!date) return "-";

  return new Date(date).toLocaleDateString(
    "hr-HR",
    {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }
  );
}

function Row({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string;
}) {
  return (
    <div
      className="
        flex
        items-start
        gap-4
        py-4
        border-b
        border-slate-100
        last:border-b-0
      "
    >
      <div
        className="
          w-10
          h-10
          rounded-xl
          bg-slate-100
          flex
          items-center
          justify-center
          text-slate-600
        "
      >
        {icon}
      </div>

      <div className="flex-1">

        <div
          className="
            text-xs
            uppercase
            tracking-wide
            text-slate-400
            mb-1
          "
        >
          {label}
        </div>

        <div
          className="
            text-slate-800
            font-medium
            break-all
          "
        >
          {value || "-"}
        </div>

      </div>
    </div>
  );
}

export default function CustomerOverview({
  customer,
}: Props) {
  return (
    <AppCard>

      <AppCardContent>

        <div className="mb-6">

          <h2
            className="
              text-2xl
              font-bold
            "
          >
            Customer Overview
          </h2>

          <p className="text-slate-500 mt-1">
            General customer information
          </p>

        </div>

        <Row
          icon={<Building2 size={18} />}
          label="Company"
          value={customer.company_name}
        />

        <Row
          icon={<Mail size={18} />}
          label="Email"
          value={customer.email}
        />

        <Row
          icon={<Phone size={18} />}
          label="Phone"
          value={customer.phone}
        />

        <Row
          icon={<Globe size={18} />}
          label="Website"
          value={customer.website}
        />

        <Row
          icon={<Tag size={18} />}
          label="Category"
          value={customer.category}
        />

        <Row
          icon={<User size={18} />}
          label="Assigned To"
          value={customer.assigned_to}
        />

        <Row
          icon={<Calendar size={18} />}
          label="Created"
          value={formatDate(customer.created_at)}
        />

      </AppCardContent>

    </AppCard>
  );
}