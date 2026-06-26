import { ReactNode } from "react";

type Props = {
  title: string;
  description?: string;
  action?: ReactNode;
};

export default function PageHeader({
  title,
  description,
  action,
}: Props) {
  return (
    <div
      className="
        flex
        flex-col
        gap-6
        lg:flex-row
        lg:items-center
        lg:justify-between
      "
    >
      <div>

        <h1
          className="
            text-4xl
            font-bold
            tracking-tight
            text-slate-900
          "
        >
          {title}
        </h1>

        {description && (
          <p
            className="
              mt-2
              text-slate-500
              text-lg
            "
          >
            {description}
          </p>
        )}

      </div>

      {action && (
        <div className="flex gap-3">
          {action}
        </div>
      )}
    </div>
  );
}