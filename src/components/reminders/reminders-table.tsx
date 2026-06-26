"use client";

import { useRouter } from "next/navigation";
import { supabase } from "../../lib/auth";
import { Reminder } from "./reminder-types";

type Props = {
  reminders: Reminder[];
  onRefresh: () => void;
};

function statusColor(status: string) {
  switch (status) {
    case "Completed":
      return "bg-green-100 text-green-700";

    case "Pending":
      return "bg-yellow-100 text-yellow-700";

    case "Cancelled":
      return "bg-red-100 text-red-700";

    default:
      return "bg-slate-100 text-slate-700";
  }
}

function reminderIcon(type: string) {
  switch (type) {
    case "Call":
      return "📞";

    case "Email":
      return "📧";

    case "Meeting":
      return "🤝";

    case "Follow Up":
      return "📄";

    default:
      return "📝";
  }
}

export default function RemindersTable({
  reminders,
  onRefresh,
}: Props) {
  const router = useRouter();

  async function completeReminder(
    id: string
  ) {
    const { error } =
      await supabase
        .from("reminders")
        .update({
          completed: true,
          status: "Completed",
        })
        .eq("id", id);

    if (error) {
      console.error(error);
      return;
    }

    onRefresh();
  }

  return (
    <div
      className="
        bg-white
        rounded-3xl
        border
        border-slate-200
        overflow-hidden
      "
    >
      <div className="overflow-x-auto">

        <table className="w-full">

          <thead
            className="
              bg-slate-50
              border-b
              border-slate-200
            "
          >
            <tr>

              <th className="p-6 text-left">
                Type
              </th>

              <th className="p-6 text-left">
                Customer
              </th>

              <th className="p-6 text-left">
                Title
              </th>

              <th className="p-6 text-center">
                Due Date
              </th>

              <th className="p-6 text-center">
                Status
              </th>

              <th className="p-6 text-center">
                Action
              </th>

            </tr>
          </thead>

          <tbody>

            {reminders.length === 0 && (

              <tr>

                <td
                  colSpan={6}
                  className="
                    p-10
                    text-center
                    text-slate-500
                  "
                >
                  No reminders found.
                </td>

              </tr>

            )}

            {reminders.map(
              (reminder) => (

                <tr
                  key={reminder.id}
                  className="
                    border-b
                    border-slate-100
                    hover:bg-slate-50
                    transition-all
                    cursor-pointer
                  "
                  onClick={() =>
                    router.push(
                      `/reminders/${reminder.id}`
                    )
                  }
                >

                  <td className="p-6 text-xl">
                    {reminderIcon(
                      reminder.reminder_type
                    )}
                  </td>

                  <td className="p-6">
                    {reminder.customers
                      ?.company_name || "-"}
                  </td>

                  <td className="p-6 font-medium">
                    {reminder.title}
                  </td>

                  <td className="p-6 text-center">
                    {new Date(
                      reminder.due_date
                    ).toLocaleString(
                      "hr-HR"
                    )}
                  </td>

                  <td className="p-6 text-center">

                    <span
                      className={`
                        px-3
                        py-2
                        rounded-xl
                        text-sm
                        font-semibold
                        ${statusColor(
                          reminder.status
                        )}
                      `}
                    >
                      {reminder.status}
                    </span>

                  </td>

                  <td
                    className="p-6 text-center"
                    onClick={(e) =>
                      e.stopPropagation()
                    }
                  >

                    {!reminder.completed && (

                      <button
                        onClick={() =>
                          completeReminder(
                            reminder.id
                          )
                        }
                        className="
                          px-4
                          py-2
                          rounded-xl
                          bg-green-600
                          hover:bg-green-700
                          text-white
                          text-sm
                        "
                      >
                        Complete
                      </button>

                    )}

                  </td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}