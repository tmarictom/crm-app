import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

export default function AppCardContent({
  children,
  className = "",
}: Props) {
  return (
    <div
      className={`
        p-8
        ${className}
      `}
    >
      {children}
    </div>
  );
}