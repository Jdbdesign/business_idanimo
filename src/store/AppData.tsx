import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  borrowers as seedBorrowers,
  teamMembers as seedTeam,
  riskGates as seedGates,
  apiKeys as seedKeys,
  notifications as seedNotifications,
} from "@/data/mock";
import type {
  ApiKey,
  Borrower,
  Notification,
  RiskGate,
  TeamMember,
} from "@/types";

interface AppDataValue {
  borrowers: Borrower[];
  addBorrower: (b: Borrower) => void;
  removeBorrower: (id: string) => void;
  team: TeamMember[];
  addTeamMember: (m: TeamMember) => void;
  updateTeamMember: (id: string, patch: Partial<TeamMember>) => void;
  removeTeamMember: (id: string) => void;
  gates: RiskGate[];
  setGates: (gates: RiskGate[]) => void;
  apiKeys: ApiKey[];
  addApiKey: (k: ApiKey) => void;
  removeApiKey: (id: string) => void;
  notifications: Notification[];
  markAllRead: () => void;
}

const AppDataContext = createContext<AppDataValue | null>(null);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [borrowers, setBorrowers] = useState<Borrower[]>(seedBorrowers);
  const [team, setTeam] = useState<TeamMember[]>(seedTeam);
  const [gates, setGates] = useState<RiskGate[]>(seedGates);
  const [apiKeys, setApiKeys] = useState<ApiKey[]>(seedKeys);
  const [notifications, setNotifications] =
    useState<Notification[]>(seedNotifications);

  const value = useMemo<AppDataValue>(
    () => ({
      borrowers,
      addBorrower: (b) => setBorrowers((prev) => [b, ...prev]),
      removeBorrower: (id) =>
        setBorrowers((prev) => prev.filter((b) => b.id !== id)),
      team,
      addTeamMember: (m) => setTeam((prev) => [...prev, m]),
      updateTeamMember: (id, patch) =>
        setTeam((prev) =>
          prev.map((m) => (m.id === id ? { ...m, ...patch } : m)),
        ),
      removeTeamMember: (id) =>
        setTeam((prev) => prev.filter((m) => m.id !== id)),
      gates,
      setGates,
      apiKeys,
      addApiKey: (k) => setApiKeys((prev) => [k, ...prev]),
      removeApiKey: (id) =>
        setApiKeys((prev) => prev.filter((k) => k.id !== id)),
      notifications,
      markAllRead: () =>
        setNotifications((prev) => prev.map((n) => ({ ...n, read: true }))),
    }),
    [borrowers, team, gates, apiKeys, notifications],
  );

  return (
    <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
  );
}

export function useAppData(): AppDataValue {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error("useAppData must be used within AppDataProvider");
  return ctx;
}
