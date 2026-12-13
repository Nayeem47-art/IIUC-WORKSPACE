import * as D from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
export const Dialog = D.Root;
export const DialogTrigger = D.Trigger;
export const DialogClose = D.Close;
export const DialogTitle = ({ className, ...p }) => <D.Title className={cn("text-2xl font-bold", className)} {...p} />;
export const DialogDescription = ({ className, ...p }) => <D.Description className={cn("text-sm text-muted-foreground", className)} {...p} />;
export const DialogHeader = ({ className, ...p }) => <div className={cn("flex flex-col gap-1", className)} {...p} />;
export const DialogFooter = ({ className, ...p }) => <div className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} {...p} />;
export const DialogContent = ({ className, children, ...p }) => (
  <D.Portal>
    <D.Overlay className="fixed inset-0 z-50 bg-black/70" />
    <D.Content className={cn("fixed left-1/2 top-1/2 z-50 grid max-h-[90vh] w-[92vw] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 overflow-y-auto rounded-lg border border-border bg-card p-6", className)} {...p}>
      {children}
      <D.Close aria-label="Close" className="absolute right-3 top-3 rounded p-1 opacity-70 hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring"><X className="h-4 w-4" /></D.Close>
    </D.Content>
  </D.Portal>
);
