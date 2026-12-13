import { forwardRef } from "react";
import { cn } from "@/lib/utils";
const base = "w-full rounded-md border border-border bg-background px-3 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
export const Input = forwardRef(({ className, ...p }, ref) => <input ref={ref} className={cn(base, "h-10", className)} {...p} />);
export const Textarea = forwardRef(({ className, ...p }, ref) => <textarea ref={ref} className={cn(base, "min-h-[110px] py-2", className)} {...p} />);
Input.displayName = "Input"; Textarea.displayName = "Textarea";
