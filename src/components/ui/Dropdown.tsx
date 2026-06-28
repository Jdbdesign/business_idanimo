import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import type { ReactNode } from "react";

interface DropdownProps {
  trigger: ReactNode;
  children: ReactNode;
  align?: "start" | "end";
}

export function Dropdown({ trigger, children, align = "end" }: DropdownProps) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>{trigger}</DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align={align}
          sideOffset={6}
          className="z-[200] min-w-[180px] overflow-hidden rounded-md border border-border bg-white p-1 shadow-card motion-safe:animate-scale-in"
        >
          {children}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

interface ItemProps {
  onSelect?: () => void;
  children: ReactNode;
  destructive?: boolean;
}

export function DropdownItem({ onSelect, children, destructive }: ItemProps) {
  return (
    <DropdownMenu.Item
      onSelect={onSelect}
      className={[
        "flex cursor-pointer items-center gap-2 rounded-sm px-2.5 py-2 text-sm outline-none transition-colors data-[highlighted]:bg-bg-subtle",
        destructive
          ? "text-destructive data-[highlighted]:bg-destructive/10"
          : "text-text-primary",
      ].join(" ")}
    >
      {children}
    </DropdownMenu.Item>
  );
}

export function DropdownSeparator() {
  return <DropdownMenu.Separator className="my-1 h-px bg-border" />;
}
