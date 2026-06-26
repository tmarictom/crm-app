import { ReactNode } from "react";

type Props = {
  title: string;
  description?: string;
  action?: ReactNode;
};

export default function AppCardHeader({
  title,
  description,
  action,
}: Props) {
  return (
    <div
      className="
        flex
        items-start
        justify-between
        border-b
        border-slate-100
        p-8
      "
    >
      <div>
        <h2 className="text-2xl font-bold">
          {title}
        </h2>

        {description && (
          <p className="text-slate-500 mt-2">
            {description}
          </p>
        )}
      </div>

      {action}
    </div>
  );
}