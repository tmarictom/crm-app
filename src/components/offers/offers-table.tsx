"use client";

import { useRouter } from "next/navigation";
import { Offer } from "./offer-types";

type Props = {
  offers: Offer[];
};

function getStatusColor(status: string) {
  switch (status) {
    case "Won":
      return "bg-green-100 text-green-700";

    case "Lost":
      return "bg-red-100 text-red-700";

    case "Negotiation":
      return "bg-yellow-100 text-yellow-700";

    case "Sent":
      return "bg-blue-100 text-blue-700";

    case "Draft":
      return "bg-slate-100 text-slate-700";

    default:
      return "bg-slate-100 text-slate-700";
  }
}

export default function OffersTable({
  offers,
}: Props) {
  const router = useRouter();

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

              <th className="text-left p-6">
                Offer
              </th>

              <th className="text-left p-6">
                Customer
              </th>

              <th className="text-left p-6">
                Title
              </th>

              <th className="text-right p-6">
                Value
              </th>

              <th className="text-center p-6">
                Status
              </th>

              <th className="text-center p-6">
                Created
              </th>

            </tr>
          </thead>

          <tbody>

            {offers.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="p-10 text-center text-slate-500"
                >
                  No offers found.
                </td>
              </tr>
            )}

            {offers.map((offer, index) => (

              <tr
                key={offer.id}
                onClick={() =>
                  router.push(`/offers/${offer.id}`)
                }
                className="
                  border-b
                  border-slate-100
                  hover:bg-indigo-50
                  cursor-pointer
                  transition-all
                "
              >

                <td className="p-6 font-semibold text-indigo-600">

                  {offer.offer_number ??
                    `OFF-${String(index + 1).padStart(
                      6,
                      "0"
                    )}`}

                </td>

                <td className="p-6">

                  {offer.customers?.company_name ||
                    "-"}

                </td>

                <td className="p-6">

                  {offer.title}

                </td>

                <td className="p-6 text-right font-semibold">

                  €
                  {Number(
                    offer.value
                  ).toLocaleString(
                    "hr-HR",
                    {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }
                  )}

                </td>

                <td className="p-6 text-center">

                  <span
                    className={`
                      inline-flex
                      items-center
                      justify-center
                      px-3
                      py-2
                      rounded-xl
                      text-sm
                      font-semibold
                      ${getStatusColor(
                        offer.status
                      )}
                    `}
                  >
                    {offer.status}
                  </span>

                </td>

                <td className="p-6 text-center text-slate-500">

                  {new Date(
                    offer.created_at
                  ).toLocaleDateString(
                    "hr-HR"
                  )}

                </td>

              </tr>

            ))}

          </tbody>

        </table>
      </div>
    </div>
  );
}