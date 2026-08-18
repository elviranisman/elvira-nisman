"use client";

import { useState } from "react";
import { useMountEffect } from "@/hooks/useMountEffect";
import { MetaPixel } from "./MetaPixel";

type Choice = "accepted" | "declined";

const storageKey = "en-tracking-consent";

export function Consent() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [asked, setAsked] = useState(true);

  useMountEffect(() => {
    const stored = window.localStorage.getItem(storageKey);
    if (stored === "accepted" || stored === "declined") {
      setChoice(stored);
      return;
    }
    setAsked(false);
  });

  const decide = (value: Choice) => {
    window.localStorage.setItem(storageKey, value);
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
            only runs if you accept.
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
