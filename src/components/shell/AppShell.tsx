import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Outlet } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { MessagesSquare, X } from "lucide-react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

interface ShellContextValue {
  setTitle: (title: string) => void;
  setRightPanel: (node: ReactNode | null) => void;
  search: string;
  setSearch: (value: string) => void;
}

const ShellContext = createContext<ShellContextValue | null>(null);

/** Set the TopBar title for the current page. */
export function usePageTitle(title: string) {
  const ctx = useShell();
  useEffect(() => {
    ctx.setTitle(title);
  }, [ctx, title]);
}

/** Render a node into the 320px right context panel (cleared on unmount). */
export function useRightPanel(node: ReactNode | null, deps: unknown[] = []) {
  const ctx = useShell();
  useEffect(() => {
    ctx.setRightPanel(node);
    return () => ctx.setRightPanel(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export function useShell(): ShellContextValue {
  const ctx = useContext(ShellContext);
  if (!ctx) throw new Error("useShell must be used within AppShell");
  return ctx;
}

export function AppShell() {
  const [title, setTitle] = useState("Overview");
  const [rightPanel, setRightPanel] = useState<ReactNode | null>(null);
  const [search, setSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const value = useMemo<ShellContextValue>(
    () => ({ setTitle, setRightPanel, search, setSearch }),
    [search],
  );

  const handleSearch = useCallback((v: string) => setSearch(v), []);

  return (
    <ShellContext.Provider value={value}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="flex h-screen overflow-hidden">
        <Sidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <TopBar
            title={title}
            searchValue={search}
            onSearchChange={handleSearch}
          />

          <div className="flex min-h-0 flex-1">
            <main
              id="main-content"
              className="min-w-0 flex-1 overflow-y-auto bg-bg-subtle"
            >
              <Outlet />
            </main>

            {/* Right context panel: docked at xl+, collapses to a drawer below */}
            {rightPanel && (
              <aside
                className="hidden w-80 flex-shrink-0 overflow-y-auto border-l border-border bg-white xl:block"
                aria-label="Context panel"
              >
                {rightPanel}
              </aside>
            )}
          </div>
        </div>

        {/* Tablet (below xl): floating trigger opens the panel as a drawer */}
        {rightPanel && (
          <Dialog.Root open={drawerOpen} onOpenChange={setDrawerOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open context panel"
                className="fixed bottom-6 right-6 z-[150] flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary text-text-inverse shadow-modal xl:hidden"
              >
                <MessagesSquare size={20} aria-hidden="true" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[300] bg-black/20 motion-safe:animate-fade-in xl:hidden" />
              <Dialog.Content className="fixed right-0 top-0 z-[300] flex h-full w-80 max-w-[calc(100vw-2rem)] flex-col bg-white shadow-modal motion-safe:animate-slide-in-right xl:hidden">
                <Dialog.Title className="sr-only">Context panel</Dialog.Title>
                <Dialog.Close
                  className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-md text-text-secondary hover:bg-bg-subtle"
                  aria-label="Close panel"
                >
                  <X size={18} aria-hidden="true" />
                </Dialog.Close>
                <div className="h-full overflow-y-auto">{rightPanel}</div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        )}
      </div>
    </ShellContext.Provider>
  );
}
