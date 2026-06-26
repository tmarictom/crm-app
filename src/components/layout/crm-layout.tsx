"use client";

import Link from "next/link";

import {
  LayoutDashboard,
  Users,
  Briefcase,
  FileText,
  Bell,
  BarChart3,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import { useState } from "react";

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Customers",
    href: "/customers",
    icon: Users,
  },
  {
    name: "Pipeline",
    href: "/pipeline",
    icon: Briefcase,
  },
  {
    name: "Offers",
    href: "/offers",
    icon: FileText,
  },
  {
    name: "Reminders",
    href: "/reminders",
    icon: Bell,
  },
  {
    name: "Analytics",
    href: "/analytics",
    icon: BarChart3,
  },
];

export function CRMLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] =
    useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* MOBILE OVERLAY */}

      {mobileOpen && (
        <div
          className="
            fixed
            inset-0
            bg-black/40
            z-40
            lg:hidden
          "
          onClick={() =>
            setMobileOpen(false)
          }
        />
      )}

      {/* SIDEBAR */}

      <aside
        className={`
          fixed lg:static
          top-0 left-0
          z-50
          h-screen
          w-[96px]
          bg-white
          border-r
          border-slate-200
          flex
          flex-col
          items-center
          justify-between
          py-8
          transition-all
          duration-300

          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >
        <div className="flex flex-col items-center w-full">
         {/* LOGO */}

<div
  className="
    w-20
    h-20
    mb-12
    flex
    items-center
    justify-center
  "
>
  <img
    src="/logo.jpg"
    alt="Company Logo"
    className="
      max-w-full
      max-h-full
      object-contain
    "
  />
</div>

          {/* NAVIGATION */}

          <nav className="flex flex-col gap-7 w-full items-center">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group"
                >
                  <div
                    className="
                      w-[68px]
                      h-[68px]
                      rounded-[26px]
                      bg-white
                      border
                      border-slate-200
                      flex
                      items-center
                      justify-center
                      shadow-sm
                      hover:bg-indigo-600
                      hover:border-indigo-600
                      hover:shadow-xl
                      transition-all
                      duration-200
                    "
                  >
                    <Icon
                      size={30}
                      className="
                        text-slate-600
                        group-hover:text-white
                        transition-all
                      "
                    />
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* LOGOUT */}

        <button className="group">
          <div
            className="
              w-[68px]
              h-[68px]
              rounded-[26px]
              bg-red-50
              border
              border-red-100
              flex
              items-center
              justify-center
              hover:bg-red-500
              hover:border-red-500
              transition-all
              duration-200
            "
          >
            <LogOut
              size={30}
              className="
                text-red-500
                group-hover:text-white
                transition-all
              "
            />
          </div>
        </button>
      </aside>

      {/* MAIN */}

      <div className="flex-1 flex flex-col min-w-0">
        {/* MOBILE TOPBAR */}

        <header
          className="
            lg:hidden
            h-20
            bg-white
            border-b
            border-slate-200
            flex
            items-center
            justify-between
            px-6
            sticky
            top-0
            z-30
          "
        >
          <button
            onClick={() =>
              setMobileOpen(true)
            }
            className="
              w-12
              h-12
              rounded-2xl
              border
              border-slate-200
              flex
              items-center
              justify-center
              bg-white
            "
          >
            <Menu size={22} />
          </button>

          <div className="font-bold text-xl">
            CRM
          </div>

          <button
            onClick={() =>
              setMobileOpen(false)
            }
            className="
              w-12
              h-12
              rounded-2xl
              border
              border-slate-200
              flex
              items-center
              justify-center
              bg-white
            "
          >
            <X size={22} />
          </button>
        </header>

        {/* PAGE CONTENT */}

        <main
          className="
            flex-1
            p-4
            sm:p-6
            lg:p-10
            overflow-x-auto
          "
        >
          {children}
        </main>
      </div>
    </div>
  );
}