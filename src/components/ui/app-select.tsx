import { SelectHTMLAttributes } from "react";

type Option = {
  label: string;
  value: string;
};

type Props = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  error?: string;
  options: Option[];
};

export default function AppSelect({
  label,
  error,
  options,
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

      <select
        {...props}
        className={`
          w-full
          h-12
          rounded-2xl
          border
          border-slate-200
          bg-white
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
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>

      {error && (
        <p className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}

    </div>
  );
}