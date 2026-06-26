import { ReactNode } from "react";

type Variant =
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "secondary";

type Props = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

export default function AppBadge({
  children,
  variant = "secondary",
  className = "",
}: Props) {
  const variants = {
    primary:
      "bg-indigo-100 text-indigo-700",

    success:
      "bg-green-100 text-green-700",

    warning:
      "bg-yellow-100 text-yellow-700",

    danger:
      "bg-red-100 text-red-700",

    info:
      "bg-sky-100 text-sky-700",

    secondary:
      "bg-slate-100 text-slate-700",
  };

  return (
    <span
      className={`
        inline-flex
        items-center
        justify-center
        px-3
        py-1.5
        rounded-xl
        text-sm
        font-semibold
        whitespace-nowrap
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}