"use client";

import {
  Building2,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";

import AppBadge from "../ui/app-badge";
import AppButton from "../ui/app-button";

import type { Customer } from "../../types";

type Props = {
  customer: Customer;

  onEdit?: () => void;

  onDelete?: () => void;

  onNewOffer?: () => void;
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

export default function CustomerHeader({
  customer,
  onEdit,
  onDelete,
  onNewOffer,
}: Props) {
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
      <div
        className="
          flex
          flex-col
          lg:flex-row
          lg:items-center
          lg:justify-between
          gap-8
        "
      >
        <div className="flex items-start gap-5">
          <div
            className="
              w-16
              h-16
              rounded-3xl
              bg-indigo-100
              flex
              items-center
              justify-center
            "
          >
            <Building2
              size={30}
              className="text-indigo-600"
            />
          </div>

          <div>
            <h1
              className="
                text-4xl
                font-bold
                leading-tight
              "
            >
              {customer.company_name}
            </h1>

            <div className="flex flex-wrap gap-2 mt-3">
              <AppBadge
                variant={getStatusVariant(
                  customer.status
                )}
              >
                {customer.status || "Unknown"}
              </AppBadge>

              <AppBadge variant="info">
                {customer.market || "No market"}
              </AppBadge>

              <AppBadge variant="secondary">
                {customer.pipeline_stage ??
                  "Lead"}
              </AppBadge>
            </div>
          </div>
        </div>

        <div
          className="
            flex
            flex-wrap
            gap-3
          "
        >
          <AppButton
            variant="secondary"
            onClick={onEdit}
          >
            <Pencil
              size={18}
              className="mr-2"
            />

            Edit
          </AppButton>

          <AppButton
            onClick={onNewOffer}
          >
            <Plus
              size={18}
              className="mr-2"
            />

            New Offer
          </AppButton>

          <AppButton
            variant="danger"
            onClick={onDelete}
          >
            <Trash2
              size={18}
              className="mr-2"
            />

            Delete
          </AppButton>
        </div>
      </div>
    </div>
  );
}