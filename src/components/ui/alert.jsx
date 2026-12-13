import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
const v = cva("relative w-full rounded-lg border p-4 text-sm", {
  variants: { variant: {
    default: "border-border bg-secondary",
    destructive: "border-destructive/50 bg-destructive/10 text-red-200",
    success: "border-emerald-500/40 bg-emerald-500/10 text-emerald-200",
  } }, defaultVariants: { variant: "default" },
});
export const Alert = ({ className, variant, ...p }) => <div role="alert" className={cn(v({ variant }), className)} {...p} />;
export const AlertTitle = ({ className, ...p }) => <h5 className={cn("mb-1 font-semibold", className)} {...p} />;
export const AlertDescription = ({ className, ...p }) => <div className={cn("opacity-90", className)} {...p} />;
