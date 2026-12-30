import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ClerkProvider } from "@clerk/react";
import { dark } from "@clerk/ui/themes";

const appearance = {
  theme: dark,
  variables: {
    colorPrimary: "#ffffff",
    colorPrimaryForeground: "#0a1f44",
    colorBackground: "#081630",
    colorForeground: "#ffffff",
    colorInput: "#0a1f44",
    colorInputForeground: "#ffffff",
    colorBorder: "rgba(255,255,255,0.18)",
    fontFamily: "Manrope, system-ui, sans-serif",
    borderRadius: "0px",
  },
  captcha: { theme: "dark" },
};

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const AuthEnabled = createContext(false);

export function ClerkOnly({ children }) {
  if (useContext(AuthEnabled)) return children;
  return (
    <main className="min-h-screen flex items-center justify-center px-6 text-center" data-testid="auth-disabled">
      <p className="text-chrome-200 max-w-md">Area riservata non ancora attiva · Private area not active yet</p>
    </main>
  );
}

export default function ClerkAuthProvider({ children }) {
  const navigate = useNavigate();
  const [config, setConfig] = useState(null);
  const [unavailable, setUnavailable] = useState(false);
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const load = async (attempt = 0) => {
      try {
        const cfg = await (await fetch(`${BACKEND_URL}/api/clerk/config`)).json();
        if (cancelled) return;
        return cfg.enabled ? setConfig(cfg) : setDisabled(true);
      } catch {}
      if (cancelled) return;
      if (attempt >= 20) return setUnavailable(true);
      setTimeout(() => load(attempt + 1), 1500);
    };
    load();
    return () => { cancelled = true; };
  }, []);

  if (disabled) return children;
  if (unavailable) return <p style={{ padding: 24 }}>Sign-in is unavailable right now. Refresh the page to try again.</p>;
  if (!config) return null;
  return (
    <ClerkProvider
      publishableKey={config.publishable_key}
      proxyUrl={config.proxy_url || undefined}
      appearance={appearance}
      routerPush={(to) => navigate(to)}
      routerReplace={(to) => navigate(to, { replace: true })}
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
      signInFallbackRedirectUrl="/admin"
      signUpFallbackRedirectUrl="/admin"
      afterSignOutUrl="/"
    >
      <AuthEnabled.Provider value>{children}</AuthEnabled.Provider>
    </ClerkProvider>
  );
}
