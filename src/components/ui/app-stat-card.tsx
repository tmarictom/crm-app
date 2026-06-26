import { ReactNode } from "react";

import AppCard from "./app-card";
import { cn } from "../../lib/utils";

type Variant =
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "secondary";

type Props = {
  title: string;
  value: string | number;
  description?: string;
  icon?: ReactNode;
  variant?: Variant;
  className?: string;
};

const variants = {
  primary: {
    bg: "bg-indigo-100",
    text: "text-indigo-700",
  },
  success: {
    bg: "bg-green-100",
    text: "text-green-700",
  },
  warning: {
    bg: "bg-yellow-100",
    text: "text-yellow-700",
  },
  danger: {
    bg: "bg-red-100",
    text: "text-red-700",
  },
  info: {
    bg: "bg-sky-100",
    text: "text-sky-700",
  },
  secondary: {
    bg: "bg-slate-100",
    text: "text-slate-700",
  },
};

export default function AppStatCard({
  title,
  value,
  description,
  icon,
  variant = "primary",
  className,
}: Props) {
  const colors = variants[variant];

  return (
    <AppCard
      className={cn(
        "p-6",
        className
      )}
    >
      <div className="flex items-start justify-between">

        <div>

          <p className="text-sm text-slate-500">
            {title}
          </p>

          <h2 className="mt-3 text-4xl font-bold text-slate-900">
            {value}
          </h2>

          {description && (
            <p className="mt-2 text-sm text-slate-500">
              {description}
            </p>
          )}

        </div>

        {icon && (
          <div
            className={cn(
              "flex h-14 w-14 items-center justify-center rounded-2xl",
              colors.bg,
              colors.text
            )}
          >
            {icon}
          </div>
        )}

      </div>
    </AppCard>
  );
}