import { TextareaHTMLAttributes } from "react";

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
};

export default function AppTextarea({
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

      <textarea
        {...props}
        className={`
          w-full
          rounded-2xl
          border
          border-slate-200
          p-4
          outline-none
          resize-none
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