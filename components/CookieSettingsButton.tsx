"use client";

import { openConsent } from "./Consent";

export function CookieSettingsButton() {
  return (
    <button className="cookieSettings" onClick={openConsent}>
      Cookie-Einstellungen öffnen
    </button>
  );
}
