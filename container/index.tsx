"use client";

import { ReactNode } from "react";
import { ContainerProps } from "@/interface";

// interface ContainerProps {
//   children: ReactNode;
//   className?: string;
// }

export default function Container({ children, className }: ContainerProps) {
  return (
    <div className={`container max-w-7xl mx-auto w-9/10 ${className ?? ""}`}>
      {children}
    </div>
  );
}
