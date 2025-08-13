import * as React from "react";
export function Card({ className = "", children }: { className?: string; children?: React.ReactNode }) {
  return <div className={"rounded-2xl border " + className}>{children}</div>;
}
export function CardHeader({ children }: { children?: React.ReactNode }) {
  return <div className="px-6 pt-6">{children}</div>;
}
export function CardTitle({ children, className="" }: { children?: React.ReactNode; className?: string }) {
  return <h3 className={"text-lg font-semibold " + className}>{children}</h3>;
}
export function CardContent({ children, className="" }: { children?: React.ReactNode; className?: string }) {
  return <div className={"px-6 pb-6 " + className}>{children}</div>;
}
