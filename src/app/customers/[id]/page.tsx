"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { CRMLayout } from "../../../components/layout/crm-layout";

import CustomerHeader from "../../../components/customers/CustomerHeader";
import CustomerOverview from "../../../components/customers/CustomerOverview";

import { useCustomer } from "../../../hooks/useCustomer";
import { CustomerDetailService } from "../../../services/customer-detail.service";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default function CustomerPage({
  params,
}: Props) {
  const { id } = use(params);

  const router = useRouter();

  const {
    customer,
    offers,
    reminders,
    activities,
    contacts,
    notes,
    files,
    loading,
    reload,
  } = useCustomer(id);

  async function handleDelete() {
    if (
      !confirm(
        "Delete this customer?"
      )
    ) {
      return;
    }

    const { error } =
      await CustomerDetailService.delete(
        id
      );

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success(
      "Customer deleted."
    );

    router.push("/customers");
  }

  if (loading) {
    return (
      <CRMLayout>
        <div className="py-24 text-center">
          Loading customer...
        </div>
      </CRMLayout>
    );
  }

  if (!customer) {
    return (
      <CRMLayout>
        <div className="py-24 text-center">
          Customer not found.
        </div>
      </CRMLayout>
    );
  }

  return (
    <CRMLayout>

      <CustomerHeader
        customer={customer}
        onDelete={handleDelete}
        onEdit={() =>
          toast.info(
            "Edit customer coming soon."
          )
        }
        onNewOffer={() =>
          router.push("/offers")
        }
      />

      <div
        className="
          grid
          grid-cols-1
          xl:grid-cols-3
          gap-8
        "
      >
        <div className="xl:col-span-2">

          <CustomerOverview
            customer={customer}
          />

        </div>

        <div className="space-y-6">

          <div
            className="
              bg-white
              rounded-3xl
              border
              border-slate-200
              p-6
            "
          >
            <h2 className="text-xl font-semibold mb-4">
              Statistics
            </h2>

            <div className="space-y-3">

              <div className="flex justify-between">
                <span>Offers</span>

                <strong>
                  {offers.length}
                </strong>
              </div>

              <div className="flex justify-between">
                <span>Activities</span>

                <strong>
                  {activities.length}
                </strong>
              </div>

              <div className="flex justify-between">
                <span>Contacts</span>

                <strong>
                  {contacts.length}
                </strong>
              </div>

              <div className="flex justify-between">
                <span>Notes</span>

                <strong>
                  {notes.length}
                </strong>
              </div>

              <div className="flex justify-between">
                <span>Files</span>

                <strong>
                  {files.length}
                </strong>
              </div>

              <div className="flex justify-between">
                <span>Reminders</span>

                <strong>
                  {reminders.length}
                </strong>
              </div>

            </div>

          </div>

        </div>

      </div>

    </CRMLayout>
  );
}