import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppShell } from "./components/shell/AppShell";
import { RequireAccess } from "./components/shell/RequireAccess";
import { AcceptInvitation } from "./pages/onboarding/AcceptInvitation";
import { BusinessConfig } from "./pages/onboarding/BusinessConfig";
import { SetupComplete } from "./pages/onboarding/SetupComplete";
import { Overview } from "./pages/dashboard/Overview";
import { BorrowerList } from "./pages/borrowers/BorrowerList";
import { BorrowerProfile } from "./pages/borrowers/BorrowerProfile";
import { WorkspaceShell } from "./pages/workspace/WorkspaceShell";
import { TeamList } from "./pages/team/TeamList";
import { RolePermissions } from "./pages/team/RolePermissions";
import { Configuration } from "./pages/config/Configuration";
import { APIKeys } from "./pages/api/APIKeys";
import { AnalysisProcessing } from "./pages/workspace/AnalysisProcessing";
import { Invitations } from "./pages/invitations/Invitations";
import { Billing } from "./pages/billing/Billing";

export const router = createBrowserRouter([
  // Onboarding (Flow 1) - full-screen, outside the app shell
  { path: "/invite/:token", element: <AcceptInvitation /> },
  { path: "/onboarding", element: <BusinessConfig /> },
  { path: "/onboarding/complete", element: <SetupComplete /> },

  // Authenticated app - everything renders inside the three-panel shell
  {
    element: <AppShell />,
    children: [
      { path: "/", element: <Navigate to="/overview" replace /> },
      {
        path: "/overview",
        element: (
          <RequireAccess feature="overview">
            <Overview />
          </RequireAccess>
        ),
      },
      {
        path: "/borrowers",
        element: (
          <RequireAccess feature="borrowers">
            <BorrowerList />
          </RequireAccess>
        ),
      },
      {
        path: "/borrowers/:borrowerId",
        element: (
          <RequireAccess feature="borrower-data">
            <BorrowerProfile />
          </RequireAccess>
        ),
      },
      {
        path: "/borrowers/:borrowerId/workspace",
        element: (
          <RequireAccess feature="workspace">
            <WorkspaceShell />
          </RequireAccess>
        ),
      },
      {
        path: "/borrowers/:borrowerId/analyzing",
        element: (
          <RequireAccess feature="borrower-data">
            <AnalysisProcessing />
          </RequireAccess>
        ),
      },
      {
        path: "/invitations",
        element: (
          <RequireAccess feature="invitations">
            <Invitations />
          </RequireAccess>
        ),
      },
      {
        path: "/team",
        element: (
          <RequireAccess feature="team">
            <TeamList />
          </RequireAccess>
        ),
      },
      {
        path: "/team/permissions",
        element: (
          <RequireAccess feature="team">
            <RolePermissions />
          </RequireAccess>
        ),
      },
      {
        path: "/configuration",
        element: (
          <RequireAccess feature="configuration">
            <Configuration />
          </RequireAccess>
        ),
      },
      {
        path: "/api-keys",
        element: (
          <RequireAccess feature="api-keys">
            <APIKeys />
          </RequireAccess>
        ),
      },
      {
        path: "/billing",
        element: (
          <RequireAccess feature="billing">
            <Billing />
          </RequireAccess>
        ),
      },
    ],
  },

  { path: "*", element: <Navigate to="/overview" replace /> },
]);
