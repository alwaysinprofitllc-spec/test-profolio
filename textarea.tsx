import * as React from "react";
export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className = "", ...props }, ref) => (
    <textarea ref={ref} className={"w-full px-3 py-2 rounded-md border outline-none min-h-[120px] " + className} {...props} />
  )
);
Textarea.displayName = "Textarea";
