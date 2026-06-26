"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import AppButton from "../ui/app-button";
import AppInput from "../ui/app-input";

import { CustomerService } from "../../services/customers.service";

import type { Customer } from "./customer-types";

type Props = {
  userId?: string;

  customer?: Customer;

  onCreated?: () => void;

  onSaved?: () => void;

  onCancel?: () => void;
};

export default function CustomerForm({
  userId,
  customer,
  onCreated,
  onSaved,
  onCancel,
}: Props) {
  const [companyName, setCompanyName] =
    useState("");

  const [market, setMarket] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [status, setStatus] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const editing =
    customer !== undefined;

  useEffect(() => {
    if (!customer) return;

    setCompanyName(
      customer.company_name ?? ""
    );

    setMarket(
      customer.market ?? ""
    );

    setCategory(
      customer.category ?? ""
    );

    setStatus(
      customer.status ?? ""
    );
  }, [customer]);

  async function handleSave() {
    if (!companyName.trim()) {
      toast.error(
        "Company name is required."
      );
      return;
    }

    setLoading(true);

    let error = null;

    if (editing) {
      ({ error } =
        await CustomerService.update(
          customer.id,
          {
            company_name:
              companyName,
            market,
            category,
            status,
          }
        ));
    } else {
      ({ error } =
        await CustomerService.create({
          company_name:
            companyName,
          market,
          category,
          status,
          pipeline_stage: "Lead",
          owner_user_id: userId,
        }));
    }

    setLoading(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success(
      editing
        ? "Customer updated."
        : "Customer created."
    );

    if (!editing) {
      setCompanyName("");
      setMarket("");
      setCategory("");
      setStatus("");
    }

    onCreated?.();

    onSaved?.();
  }

  return (
    <div className="space-y-6">

      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          gap-4
        "
      >

        <AppInput
          label="Company"
          placeholder="Company name"
          value={companyName}
          onChange={(e) =>
            setCompanyName(
              e.target.value
            )
          }
        />

        <AppInput
          label="Market"
          placeholder="Market"
          value={market}
          onChange={(e) =>
            setMarket(
              e.target.value
            )
          }
        />

        <AppInput
          label="Category"
          placeholder="Category"
          value={category}
          onChange={(e) =>
            setCategory(
              e.target.value
            )
          }
        />

        <AppInput
          label="Status"
          placeholder="Status"
          value={status}
          onChange={(e) =>
            setStatus(
              e.target.value
            )
          }
        />

      </div>

      <div className="flex justify-end gap-3">

        {onCancel && (

          <AppButton
            variant="secondary"
            onClick={onCancel}
          >
            Cancel
          </AppButton>

        )}

        <AppButton
          onClick={handleSave}
          disabled={loading}
        >
          {loading
            ? "Saving..."
            : editing
            ? "Save Changes"
            : "Create Customer"}
        </AppButton>

      </div>

    </div>
  );
}