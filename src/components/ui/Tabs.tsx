import * as RadixTabs from "@radix-ui/react-tabs";
import type { ReactNode } from "react";

export const TabsRoot = RadixTabs.Root;
export const TabsContent = RadixTabs.Content;

interface TabsListProps {
  children: ReactNode;
  /** "scroll" allows the bar to scroll horizontally for many tabs. */
  variant?: "default" | "scroll";
  className?: string;
}

export function TabsList({
  children,
  variant = "default",
  className = "",
}: TabsListProps) {
  return (
    <RadixTabs.List
      className={[
        "flex gap-1 border-b border-border",
        variant === "scroll" ? "overflow-x-auto" : "flex-wrap",
        className,
      ].join(" ")}
    >
      {children}
    </RadixTabs.List>
  );
}

interface TabTriggerProps {
  value: string;
  children: ReactNode;
}

export function TabTrigger({ value, children }: TabTriggerProps) {
  return (
    <RadixTabs.Trigger
      value={value}
      className="relative -mb-px whitespace-nowrap border-b-2 border-transparent px-3.5 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary data-[state=active]:border-brand-primary data-[state=active]:text-text-primary"
    >
      {children}
    </RadixTabs.Trigger>
  );
}
