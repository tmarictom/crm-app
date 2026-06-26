"use client";

import { FileText, Euro, CheckCircle, Clock3 } from "lucide-react";
import { Offer } from "./offer-types";

type Props = {
  offers: Offer[];
};

export default function OfferStats({
  offers,
}: Props) {
  const totalOffers = offers.length;

  const totalValue = offers.reduce(
    (sum, offer) =>
      sum + Number(offer.value || 0),
    0
  );

  const activeOffers = offers.filter(
    (o) =>
      o.status === "active"
  ).length;

  const avgValue =
    totalOffers === 0
      ? 0
      : Math.round(
          totalValue / totalOffers
        );

  const cards = [
    {
      title: "Offers",
      value: totalOffers,
      icon: FileText,
    },
    {
      title: "Total Value",
      value:
        "€ " +
        totalValue.toLocaleString(),
      icon: Euro,
    },
    {
      title: "Active",
      value: activeOffers,
      icon: CheckCircle,
    },
    {
      title: "Average",
      value:
        "€ " +
        avgValue.toLocaleString(),
      icon: Clock3,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="
              bg-white
              rounded-3xl
              border
              border-slate-200
              p-7
            "
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-slate-500 mb-2">
                  {card.title}
                </p>

                <h2 className="text-3xl font-bold">
                  {card.value}
                </h2>
              </div>

              <div
                className="
                  w-12
                  h-12
                  rounded-2xl
                  bg-indigo-50
                  flex
                  items-center
                  justify-center
                "
              >
                <Icon
                  size={22}
                  className="text-indigo-600"
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}