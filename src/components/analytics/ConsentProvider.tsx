"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  AnalyticsEvent,
  readConsent,
  setGaDisabled,
  trackEvent,
  writeConsent,
  type ConsentValue,
} from "@/lib/analytics";
import { ConsentBanner } from "./ConsentBanner";
import { GoogleAnalytics } from "./GoogleAnalytics";

type ConsentContextValue = {
  consent: ConsentValue | null;
  /** Reopen the consent banner so the visitor can change their choice. */
  openSettings: () => void;
};

const ConsentContext = createContext<ConsentContextValue>({
  consent: null,
  openSettings: () => {},
});

export function useConsent(): ConsentContextValue {
  return useContext(ConsentContext);
}

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsent] = useState<ConsentValue | null>(null);
  const [ready, setReady] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(false);
  const [gaActive, setGaActive] = useState(false);
  const [fireAccept, setFireAccept] = useState(false);

  // Read the stored choice once, on the client, to avoid hydration mismatches.
  useEffect(() => {
    const stored = readConsent();
    if (stored === "granted") {
      setConsent("granted");
      setGaDisabled(false);
      setGaActive(true);
    } else if (stored === "denied") {
      setConsent("denied");
      setGaDisabled(true);
    } else {
      setBannerOpen(true); // first visit — ask
    }
    setReady(true);
  }, []);

  const accept = useCallback(() => {
    writeConsent("granted");
    setGaDisabled(false);
    setConsent("granted");
    setFireAccept(true);
    setGaActive(true);
    setBannerOpen(false);
    // Fires now if GA was already loaded (re-accept); otherwise the GA init
    // script emits it after `config` on first load.
    trackEvent(AnalyticsEvent.cookieAccept, { method: "consent_banner" });
  }, []);

  const decline = useCallback(() => {
    // Only reaches GA if it was previously loaded — i.e. a meaningful opt-out.
    trackEvent(AnalyticsEvent.cookieDecline, { method: "consent_banner" });
    writeConsent("denied");
    setGaDisabled(true);
    setConsent("denied");
    setBannerOpen(false);
  }, []);

  const dismiss = useCallback(() => setBannerOpen(false), []);
  const openSettings = useCallback(() => setBannerOpen(true), []);

  const ctx = useMemo(
    () => ({ consent, openSettings }),
    [consent, openSettings],
  );

  return (
    <ConsentContext.Provider value={ctx}>
      {children}
      {gaActive ? <GoogleAnalytics fireAcceptEvent={fireAccept} /> : null}
      {ready && bannerOpen ? (
        <ConsentBanner
          onAccept={accept}
          onDecline={decline}
          onDismiss={dismiss}
          dismissible={consent !== null}
        />
      ) : null}
    </ConsentContext.Provider>
  );
}
