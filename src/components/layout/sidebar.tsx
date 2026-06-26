"use client";

import Link from "next/link";

import {
  LayoutDashboard,
  Users,
  Briefcase,
  Bell,
  FileText,
  BarChart3,
  Settings,
} from "lucide-react";

const items = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
  },
  {
    label: "Customers",
    icon: Users,
    href: "/customers",
  },
  {
    label: "Pipeline",
    icon: Briefcase,
    href: "/pipeline",
  },
  {
    label: "Reminders",
    icon: Bell,
    href: "/reminders",
  },
  {
    label: "Offers",
    icon: FileText,
    href: "/offers",
  },
  {
    label: "Reports",
    icon: BarChart3,
    href: "/reports",
  },
  {
    label: "Settings",
    icon: Settings,
    href: "/settings",
  },
];

export function Sidebar() {
  return (
    <aside
      className="
        w-[110px]
        bg-white
        border-r
        border-slate-200
        min-h-screen
        flex
        flex-col
        items-center
        py-6
      "
    >
      <div
        className="
          w-16
          h-16
          mb-10
          flex
          items-center
          justify-center
        "
      >
        <img
          src="/logo.jpg"
          alt="Company Logo"
          className="
            w-16
            h-16
            object-contain
          "
        />
      </div>

      <nav className="flex flex-col gap-6">
        {items.map((item, index) => {
          const Icon = item.icon;

          return (
            <Link
              key={index}
              href={item.href}
              className="
                flex
                flex-col
                items-center
                gap-2
                text-slate-500
                hover:text-indigo-600
                transition-all
                group
              "
            >
              <div
                className="
                  w-16
                  h-16
                  rounded-3xl
                  flex
                  items-center
                  justify-center
                  group-hover:bg-indigo-50
                  transition-all
                "
              >
                <Icon size={32} strokeWidth={1.8} />
              </div>

              <span className="text-sm font-medium">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}