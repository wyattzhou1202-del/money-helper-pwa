import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`glass-card rounded-3xl p-5 shadow-soft ${className}`}>
      {children}
    </div>
  );
}
