import * as React from "react";
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className = "", ...props }, ref) => (
    <input ref={ref} className={"w-full px-3 py-2 rounded-md border outline-none " + className} {...props} />
  )
);
Input.displayName = "Input";
