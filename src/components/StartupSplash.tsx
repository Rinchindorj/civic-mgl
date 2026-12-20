"use client";

import { useEffect, useState } from "react";
import { useAppState } from "@/context/AppStateContext";
import { Emblem } from "./Logo";
import { SPLASH_KEY } from "./Splash";

function firstLaunch() {
  try {
    return !sessionStorage.getItem(SPLASH_KEY);
  } catch {
    return true;
  }
}

/** Launch screen with the same admin logo as the header. Plays once per browser session. */
export default function StartupSplash() {
  const { brandLogoUrl } = useAppState().state.themeConfig;
  const [show, setShow] = useState(firstLaunch);

  useEffect(() => {
    try {
      sessionStorage.setItem(SPLASH_KEY, "1");
    } catch {}
  }, []);

  if (!show) return null;
  return (
    <div
      aria-hidden
      // The logo's own animationend bubbles up here too.
      onAnimationEnd={(e) => e.target === e.currentTarget && setShow(false)}
      className="animate-splash fixed inset-0 z-[9999] grid place-items-center bg-[#224193] px-8"
    >
      <div className="animate-splash-logo">
        {brandLogoUrl ? (
          // Header logos are made for a light background; the white tile keeps dark or opaque ones clean on blue.
          <div className="rounded-[28px] bg-white p-6 shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element -- admin-uploaded data URL */}
            <img src={brandLogoUrl} alt="" className="h-24 w-auto max-w-[220px] object-contain" draggable={false} />
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4">
            <Emblem className="size-24" />
            <p className="text-[28px] font-extrabold tracking-tight text-white">Civic MGL</p>
          </div>
        )}
      </div>
    </div>
  );
}
