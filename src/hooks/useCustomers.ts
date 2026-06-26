"use client";

import { useCallback, useEffect, useState } from "react";

import { CustomerDetailService } from "../services/customer-detail.service";

import type { Customer } from "../types";

type CustomerWorkspace = {
  customer: Customer | null;

  offers: any[];

  reminders: any[];

  activities: any[];

  contacts: any[];

  notes: any[];

  files: any[];

  loading: boolean;

  reload: () => Promise<void>;
};

export function useCustomers(
  customerId: string
): CustomerWorkspace {
  const [customer, setCustomer] =
    useState<Customer | null>(null);

  const [offers, setOffers] =
    useState<any[]>([]);

  const [reminders, setReminders] =
    useState<any[]>([]);

  const [activities, setActivities] =
    useState<any[]>([]);

  const [contacts, setContacts] =
    useState<any[]>([]);

  const [notes, setNotes] =
    useState<any[]>([]);

  const [files, setFiles] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  const loadCustomer =
    useCallback(async () => {
      if (!customerId) return;

      setLoading(true);

      try {
        const [
          customerRes,
          offersRes,
          remindersRes,
          activitiesRes,
          contactsRes,
          notesRes,
          filesRes,
        ] = await Promise.all([
          CustomerDetailService.getById(
            customerId
          ),

          CustomerDetailService.getOffers(
            customerId
          ),

          CustomerDetailService.getReminders(
            customerId
          ),

          CustomerDetailService.getActivities(
            customerId
          ),

          CustomerDetailService.getContacts(
            customerId
          ),

          CustomerDetailService.getNotes(
            customerId
          ),

          CustomerDetailService.getFiles(
            customerId
          ),
        ]);

        setCustomer(
          customerRes.data ?? null
        );

        setOffers(
          offersRes.data ?? []
        );

        setReminders(
          remindersRes.data ?? []
        );

        setActivities(
          activitiesRes.data ?? []
        );

        setContacts(
          contactsRes.data ?? []
        );

        setNotes(
          notesRes.data ?? []
        );

        setFiles(
          filesRes.data ?? []
        );
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }, [customerId]);

  useEffect(() => {
    loadCustomer();
  }, [loadCustomer]);

  return {
    customer,

    offers,

    reminders,

    activities,

    contacts,

    notes,

    files,

    loading,

    reload: loadCustomer,
  };
}