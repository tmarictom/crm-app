import { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export default function AppInput({
  label,
  error,
  className = "",
  ...props
}: Props) {
  return (
    <div className="w-full">

      {label && (
        <label className="block mb-2 text-sm font-medium text-slate-700">
          {label}
        </label>
      )}

      <input
        {...props}
        className={`
          w-full
          h-12
          rounded-2xl
          border
          border-slate-200
          px-4
          outline-none
          transition-all
          duration-200
          focus:border-indigo-500
          focus:ring-4
          focus:ring-indigo-100
          disabled:bg-slate-100
          disabled:text-slate-400
          ${error ? "border-red-500" : ""}
          ${className}
        `}
      />

      {error && (
        <p className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}

    </div>
  );
}