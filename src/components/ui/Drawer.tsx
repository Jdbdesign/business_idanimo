import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";

interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children: ReactNode;
}

// Slides in from the right (480px). Uses a lighter scrim so the main content
// stays partially visible (design.md Section 6). Escape + backdrop close.
export function Drawer({ open, onOpenChange, title, children }: DrawerProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[300] bg-black/20 motion-safe:animate-fade-in" />
        <Dialog.Content className="fixed right-0 top-0 z-[300] flex h-full w-[480px] max-w-[calc(100vw-2rem)] flex-col bg-white shadow-modal motion-safe:animate-slide-in-right">
          <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
            <Dialog.Title className="font-display text-lg font-bold text-text-primary">
              {title}
            </Dialog.Title>
            <Dialog.Close
              className="-mr-1 flex h-8 w-8 items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-bg-subtle hover:text-text-primary"
              aria-label="Close panel"
            >
              <X size={18} aria-hidden="true" />
            </Dialog.Close>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
            {children}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
