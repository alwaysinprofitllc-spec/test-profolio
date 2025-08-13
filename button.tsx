import * as React from "react";
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean; className?: string; children?: React.ReactNode };
export function Button({ asChild, className = "", children, ...props }: Props) {
  const cls = "inline-flex items-center justify-center px-3 py-2 rounded-md text-sm font-medium transition " + className;
  if (asChild) return <span className={cls}>{children}</span>;
  return <button className={cls} {...props}>{children}</button>;
}
export default Button;
