import * as Tooltip from "@radix-ui/react-tooltip";
import { Info } from "lucide-react";
import type { ReactNode } from "react";

interface InfoTooltipProps {
  content: ReactNode;
  label?: string;
}

export function InfoTooltip({ content, label = "More information" }: InfoTooltipProps) {
  return (
    <Tooltip.Provider delayDuration={150}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <button
            type="button"
            aria-label={label}
            className="text-text-secondary hover:text-text-primary"
          >
            <Info size={14} aria-hidden="true" />
          </button>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            sideOffset={6}
            className="z-[400] max-w-[240px] rounded-md bg-bg-deep px-3 py-2 text-xs leading-relaxed text-text-inverse shadow-modal"
          >
            {content}
            <Tooltip.Arrow className="fill-bg-deep" />
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}
