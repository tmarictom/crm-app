"use client";

import { useEffect, useState } from "react";

import { Bell } from "lucide-react";

import { supabase } from "../lib/auth";

export function NotificationCenter() {
  const [notifications, setNotifications] =
    useState<any[]>([]);

  const [open, setOpen] =
    useState(false);

  async function loadNotifications() {
    const { data, error } =
      await supabase
        .from("reminders")
        .select("*")
        .eq("completed", false)
        .order("due_date", {
          ascending: true,
        })
        .limit(10);

    if (error) {
      console.error(error);
      return;
    }

    setNotifications(data || []);
  }

  useEffect(() => {
    loadNotifications();
  }, []);

  const overdueCount =
    notifications.filter(
      (n) =>
        new Date(n.due_date) <
        new Date()
    ).length;

  return (
    <div className="relative">
      <button
        onClick={() =>
          setOpen(!open)
        }
        className="
          relative
          w-14
          h-14
          rounded-2xl
          bg-white
          border
          border-slate-200
          flex
          items-center
          justify-center
          shadow-sm
        "
      >
        <Bell
          size={22}
          className="text-slate-600"
        />

        {overdueCount > 0 && (
          <div
            className="
              absolute
              -top-1
              -right-1
              w-6
              h-6
              rounded-full
              bg-red-500
              text-white
              text-xs
              flex
              items-center
              justify-center
              font-medium
            "
          >
            {overdueCount}
          </div>
        )}
      </button>

      {open && (
        <div
          className="
            absolute
            right-0
            top-16
            w-[380px]
            bg-white
            border
            border-slate-200
            rounded-3xl
            shadow-2xl
            p-6
            z-50
          "
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">
              Notifications
            </h2>

            <div
              className="
                px-3 py-1
                rounded-xl
                bg-red-100
                text-red-700
                text-sm
                font-medium
              "
            >
              {overdueCount} overdue
            </div>
          </div>

          <div className="space-y-4 max-h-[500px] overflow-y-auto">
            {notifications.map(
              (notification) => {
                const isOverdue =
                  new Date(
                    notification.due_date
                  ) < new Date();

                return (
                  <div
                    key={notification.id}
                    className={`
                      rounded-2xl
                      border
                      p-4

                      ${
                        isOverdue
                          ? "border-red-200 bg-red-50"
                          : "border-slate-200 bg-slate-50"
                      }
                    `}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium">
                        {notification.title}
                      </h3>

                      {isOverdue && (
                        <div
                          className="
                            px-2 py-1
                            rounded-lg
                            bg-red-100
                            text-red-700
                            text-xs
                            font-medium
                          "
                        >
                          Overdue
                        </div>
                      )}
                    </div>

                    <p className="text-sm text-slate-500 mb-3">
                      {
                        notification.description
                      }
                    </p>

                    <p className="text-xs text-slate-400">
                      {new Date(
                        notification.due_date
                      ).toLocaleString()}
                    </p>
                  </div>
                );
              }
            )}

            {notifications.length === 0 && (
              <div className="text-center py-10 text-slate-400">
                No notifications
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}