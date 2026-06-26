import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

export default function AppPage({
  children,
  className = "",
}: Props) {
  return (
    <main
      className={`
        max-w-7xl
        mx-auto
        p-8
        space-y-8
        ${className}
      `}
    >
      {children}
    </main>
  );
}