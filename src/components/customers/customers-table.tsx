"use client";

import Link from "next/link";
import { Eye, Pencil, Trash2 } from "lucide-react";

import AppBadge from "../ui/app-badge";
import AppButton from "../ui/app-button";

import type { Customer } from "../../types";

type Props = {
  customers: Customer[];

  onEdit?: (customer: Customer) => void;

  onDelete?: (customer: Customer) => void;
};

function getStatusVariant(
  status?: string
):
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "secondary" {
  switch (status?.toLowerCase()) {
    case "active":
      return "success";

    case "lead":
      return "warning";

    case "inactive":
      return "secondary";

    default:
      return "primary";
  }
}

export default function CustomersTable({
  customers,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div
      className="
        bg-white
        rounded-3xl
        border
        border-slate-200
        overflow-hidden
      "
    >
      <div className="overflow-x-auto">

        <table className="w-full">

          <thead
            className="
              bg-slate-50
              border-b
              border-slate-200
            "
          >
            <tr>

              <th className="text-left px-6 py-4 font-semibold">
                Company
              </th>

              <th className="text-left px-6 py-4 font-semibold">
                Market
              </th>

              <th className="text-left px-6 py-4 font-semibold">
                Category
              </th>

              <th className="text-left px-6 py-4 font-semibold">
                Status
              </th>

              <th className="text-left px-6 py-4 font-semibold">
                Pipeline
              </th>

              <th className="text-left px-6 py-4 font-semibold">
                Assigned
              </th>

              <th className="text-right px-6 py-4 font-semibold">
                Actions
              </th>

            </tr>
          </thead>

          <tbody>

            {customers.length === 0 && (

              <tr>

                <td
                  colSpan={7}
                  className="
                    py-16
                    text-center
                    text-slate-500
                  "
                >
                  No customers found.
                </td>

              </tr>

            )}

            {customers.map((customer) => (

              <tr
                key={customer.id}
                className="
                  border-b
                  border-slate-100
                  hover:bg-slate-50
                  transition-colors
                "
              >

                <td className="px-6 py-4 font-medium">

                  <Link
                    href={`/customers/${customer.id}`}
                    className="
                      hover:text-indigo-600
                    "
                  >
                    {customer.company_name}
                  </Link>

                </td>

                <td className="px-6 py-4">
                  {customer.market || "-"}
                </td>

                <td className="px-6 py-4">

                  <AppBadge variant="info">
                    {customer.category || "-"}
                  </AppBadge>

                </td>

                <td className="px-6 py-4">

                  <AppBadge
                    variant={getStatusVariant(
                      customer.status
                    )}
                  >
                    {customer.status || "-"}
                  </AppBadge>

                </td>

                <td className="px-6 py-4">

                  <AppBadge variant="secondary">
                    {customer.pipeline_stage ??
                      "Lead"}
                  </AppBadge>

                </td>

                <td className="px-6 py-4">
                  {customer.assigned_to ?? "-"}
                </td>

                <td className="px-6 py-4">

                  <div className="flex justify-end gap-2">

                    <Link
                      href={`/customers/${customer.id}`}
                    >
                      <AppButton
                        variant="ghost"
                      >
                        <Eye size={18} />
                      </AppButton>
                    </Link>

                    <AppButton
                      variant="secondary"
                      onClick={() =>
                        onEdit?.(
                          customer
                        )
                      }
                    >
                      <Pencil size={18} />
                    </AppButton>

                    <AppButton
                      variant="danger"
                      onClick={() =>
                        onDelete?.(
                          customer
                        )
                      }
                    >
                      <Trash2 size={18} />
                    </AppButton>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>
    </div>
  );
}