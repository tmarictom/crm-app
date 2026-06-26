"use client";

import { Reminder } from "./reminder-types";

type Props = {
  reminders: Reminder[];
};

export default function ReminderStats({
  reminders,
}: Props) {
  const today = new Date();

  const pending =
    reminders.filter(
      (r) =>
        r.status === "Pending"
    ).length;

  const completed =
    reminders.filter(
      (r) =>
        r.completed
    ).length;

  const overdue =
    reminders.filter((r) => {
      if (r.completed) return false;

      return (
        new Date(r.due_date) <
        today
      );
    }).length;

  const todayCount =
    reminders.filter((r) => {
      const due =
        new Date(r.due_date);

      return (
        due.toDateString() ===
        today.toDateString()
      );
    }).length;

  const cards = [
    {
      title: "Pending",
      value: pending,
      color:
        "bg-yellow-50 text-yellow-700",
    },
    {
      title: "Completed",
      value: completed,
      color:
        "bg-green-50 text-green-700",
    },
    {
      title: "Today",
      value: todayCount,
      color:
        "bg-blue-50 text-blue-700",
    },
    {
      title: "Overdue",
      value: overdue,
      color:
        "bg-red-50 text-red-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

      {cards.map((card) => (

        <div
          key={card.title}
          className="
            bg-white
            rounded-3xl
            border
            border-slate-200
            p-6
          "
        >
          <div
            className={`
              inline-flex
              px-3
              py-2
              rounded-xl
              text-sm
              font-semibold
              ${card.color}
            `}
          >
            {card.title}
          </div>

          <div className="mt-5 text-4xl font-bold">
            {card.value}
          </div>
        </div>

      ))}

    </div>
  );
}