import type { ReactNode } from "react";

interface PageShellProps {
  children: ReactNode;
  className?: string;
}

export default function PageShell({ children, className = "" }: PageShellProps) {
  return (
    <main
      id="main-content"
      className={`min-h-screen pt-20 lg:pt-24 bg-[#08080B] ${className}`}
    >
      {children}
    </main>
  );
}
