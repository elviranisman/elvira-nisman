"use client";

import Link from "next/link";
import { useState } from "react";
import { useMountEffect } from "@/hooks/useMountEffect";
import { MetaPixel } from "./MetaPixel";

type Choice = "accepted" | "declined";

const storageKey = "en-tracking-consent";
const openEvent = "en-consent-open";

export function openConsent() {
  window.dispatchEvent(new Event(openEvent));
}

export function Consent() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [asked, setAsked] = useState(true);

  useMountEffect(() => {
    const stored = window.localStorage.getItem(storageKey);
    if (stored === "accepted" || stored === "declined") {
      setChoice(stored);
    } else {
      setAsked(false);
    }

    const reopen = () => setAsked(false);
    window.addEventListener(openEvent, reopen);
    return () => window.removeEventListener(openEvent, reopen);
  });

  const decide = (value: Choice) => {
    window.localStorage.setItem(storageKey, value);
    if (choice === "accepted" && value === "declined") {
      window.location.reload();
      return;
    }
    setChoice(value);
    setAsked(true);
  };

  return (
    <>
      {choice === "accepted" && <MetaPixel />}
      {!asked && (
        <div className="consentBanner">
          <p className="text">
            This site uses Meta Pixel to measure visits and ad performance. It
            only runs if you accept.{" "}
            <Link href="/datenschutz" className="policy">
              Privacy policy
            </Link>
          </p>
          <div className="actions">
            <button className="accept" onClick={() => decide("accepted")}>
              Accept
            </button>
            <button className="decline" onClick={() => decide("declined")}>
              Decline
            </button>
          </div>
        </div>
      )}
    </>
  );
}
