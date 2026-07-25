"use client";

import { useConsent } from "./ConsentProvider";

/** Footer control that reopens the analytics consent banner. */
export function CookieSettingsButton({ className }: { className?: string }) {
  const { openSettings } = useConsent();
  return (
    <button
      type="button"
      onClick={openSettings}
      className={className}
    >
      Cookie Settings
    </button>
  );
}
