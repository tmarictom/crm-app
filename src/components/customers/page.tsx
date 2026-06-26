"use client";

import { useEffect, useMemo, useState } from "react";

import { CRMLayout } from "../../components/layout/crm-layout";

import AppPage from "../../components/ui/app-page";
import PageHeader from "../../components/ui/page-header";

import CustomerStats from "../../components/customers/customer-stats";
import CustomerToolbar from "../../components/customers/customer-toolbar";
import CustomerForm from "../../components/customers/customer-form";
import CustomersTable from "../../components/customers/customers-table";

import type {
  Customer,
  CustomerProfile,
} from "../../components/customers/customer-types";

import {
  filterCustomers,
  getMarkets,
} from "../../components/customers/customer-utils";

import { CustomerService } from "../../services/customers.service";
import { UserService } from "../../services/users.service";
import { AuthService } from "../../services/auth.service";

export default function CustomersPage() {
  const [customers, setCustomers] =
    useState<Customer[]>([]);

  const [user, setUser] =
    useState<any>(null);

  const [profile, setProfile] =
    useState<CustomerProfile | null>(
      null
    );

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [marketFilter, setMarketFilter] =
    useState("All");

  async function loadUser() {
    const {
      data: { user },
    } = await AuthService.getCurrentUser();

    setUser(user);

    if (!user) return;

    const {
      data,
      error,
    } = await UserService.getById(
      user.id
    );

    if (error) {
      console.error(error);
      return;
    }

    setProfile(data);
  }

  async function loadCustomers() {
    setLoading(true);

    const {
      data: { user },
    } = await AuthService.getCurrentUser();

    if (!user) {
      setLoading(false);
      return;
    }

    const {
      data: profileData,
    } = await UserService.getById(
      user.id
    );

    const {
      data,
      error,
    } =
      await CustomerService.getAll(
        profileData?.role === "sales"
          ? user.id
          : undefined
      );

    setLoading(false);

    if (error) {
      console.error(error);
      return;
    }

    setCustomers(data ?? []);
  }

  useEffect(() => {
    loadUser();
    loadCustomers();
  }, []);

  const filteredCustomers =
    useMemo(() => {
      return filterCustomers(
        customers,
        search,
        statusFilter,
        marketFilter
      );
    }, [
      customers,
      search,
      statusFilter,
      marketFilter,
    ]);

  const markets =
    useMemo(() => {
      return getMarkets(customers);
    }, [customers]);

      return (
    <CRMLayout>
      <AppPage>

        <PageHeader
          title="Customers"
          description="Manage all customer accounts"
        />

        <CustomerStats
          customers={filteredCustomers}
        />

        <CustomerToolbar
          search={search}
          onSearchChange={setSearch}
          status={statusFilter}
          onStatusChange={setStatusFilter}
          market={marketFilter}
          onMarketChange={setMarketFilter}
          markets={markets}
        />

        <CustomerForm
          userId={user?.id}
          onCreated={loadCustomers}
        />

        {loading ? (

          <div
            className="
              bg-white
              rounded-3xl
              border
              border-slate-200
              p-12
              text-center
              text-slate-500
            "
          >
            Loading customers...
          </div>

        ) : (

          <CustomersTable
            customers={filteredCustomers}
            onEdit={(customer) => {
              console.log(
                "Edit customer",
                customer
              );
            }}
            onDelete={(customer) => {
              console.log(
                "Delete customer",
                customer
              );
            }}
          />

        )}

      </AppPage>
    </CRMLayout>
  );
}