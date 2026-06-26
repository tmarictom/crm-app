"use client";

import { ReactNode, useEffect, useState } from "react";

import {
  DndContext,
  DragEndEvent,
  useDraggable,
  useDroppable,
} from "@dnd-kit/core";

import { CRMLayout } from "../../components/layout/crm-layout";
import { supabase } from "../../lib/auth";

const stages = [
  "Lead",
  "Contacted",
  "Qualified",
  "Offer",
  "Negotiation",
  "Won",
  "Lost",
];

function PipelineColumn({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  const { setNodeRef } = useDroppable({
    id,
  });

  return (
    <div ref={setNodeRef}>
      {children}
    </div>
  );
}

function CustomerCard({
  customer,
}: {
  customer: any;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
  } = useDraggable({
    id: customer.id,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="
        bg-white
        rounded-2xl
        border
        border-slate-200
        p-4
        cursor-grab
        hover:shadow-md
        transition-all
      "
    >
      <h3 className="font-semibold">
        {customer.company_name}
      </h3>

      <p className="text-sm text-slate-500 mt-2">
        {customer.category}
      </p>

      <p className="text-sm text-slate-400 mt-1">
        {customer.assigned_to}
      </p>
    </div>
  );
}

export default function PipelinePage() {
  const [customers, setCustomers] =
    useState<any[]>([]);

  async function loadCustomers() {
    const { data, error } =
      await supabase
        .from("customers")
        .select("*")
        .order("created_at", {
          ascending: false,
        });

    if (error) {
      console.error(error);
      return;
    }

    setCustomers(data || []);
  }

  async function updateStage(
    customerId: string,
    newStage: string
  ) {
    const { error } = await supabase
      .from("customers")
      .update({
        pipeline_stage: newStage,
      })
      .eq("id", customerId);

    if (error) {
      console.error(error);
      return;
    }

    setCustomers((prev) =>
      prev.map((customer) =>
        customer.id === customerId
          ? {
              ...customer,
              pipeline_stage: newStage,
            }
          : customer
      )
    );
  }

  function handleDragEnd(
    event: DragEndEvent
  ) {
    const {
      active,
      over,
    } = event;

    if (!over) return;

    const customerId =
      String(active.id);

    const newStage =
      String(over.id);

    updateStage(
      customerId,
      newStage
    );
  }

  useEffect(() => {
    loadCustomers();
  }, []);

  return (
    <CRMLayout>
      <DndContext
        onDragEnd={handleDragEnd}
      >
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-3">
            Sales Pipeline
          </h1>

          <p className="text-slate-500">
            Track customers through the sales process
          </p>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-6">
          {stages.map((stage) => (
            <PipelineColumn
              id={stage}
              key={stage}
            >
              <div
                className="
                  min-w-[320px]
                  bg-slate-100
                  rounded-3xl
                  p-4
                "
              >
                <div className="mb-4">
                  <h2 className="font-bold text-lg">
                    {stage}
                  </h2>

                  <p className="text-sm text-slate-500">
                    {
                      customers.filter(
                        (c) =>
                          c.pipeline_stage ===
                          stage
                      ).length
                    }{" "}
                    customers
                  </p>
                </div>

                <div className="space-y-4">
                  {customers
                    .filter(
                      (c) =>
                        c.pipeline_stage ===
                        stage
                    )
                    .map((customer) => (
                      <CustomerCard
                        key={customer.id}
                        customer={customer}
                      />
                    ))}
                </div>
              </div>
            </PipelineColumn>
          ))}
        </div>
      </DndContext>
    </CRMLayout>
  );
}