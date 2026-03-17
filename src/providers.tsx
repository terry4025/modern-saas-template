import { KindeProvider } from "@kinde-oss/kinde-auth-react";
import { ThemeProvider } from "./components/theme-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <KindeProvider
      clientId={import.meta.env.VITE_KINDE_CLIENT_ID || "mock_client_id"}
      domain={import.meta.env.VITE_KINDE_DOMAIN || "https://mock.kinde.com"}
      redirectUri={import.meta.env.VITE_KINDE_REDIRECT_URL || window.location.origin}
      logoutUri={import.meta.env.VITE_KINDE_LOGOUT_URL || window.location.origin}
    >
      <ThemeProvider defaultTheme="system" storageKey="app-theme">
        {children}
      </ThemeProvider>
    </KindeProvider>
  );
}
