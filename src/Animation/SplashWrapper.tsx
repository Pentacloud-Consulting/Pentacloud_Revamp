"use client";

import React, { useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import SplashAnimation from "./SplashAnimation";

export default function SplashWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [showSplash, setShowSplash] = useState(false);

  useEffect(() => {
    if (pathname === "/" && !sessionStorage.getItem("splash_shown")) {
      document.documentElement.dataset.splash = "1";
      setShowSplash(true);
    } else {
      delete document.documentElement.dataset.splash;
    }
  }, [pathname]);

  const handleRevealContent = useCallback(() => {
    delete document.documentElement.dataset.splash;
  }, []);

  const handleComplete = useCallback(() => {
    sessionStorage.setItem("splash_shown", "true");
    delete document.documentElement.dataset.splash;
    setShowSplash(false);
  }, []);

  return (
    <>
      {showSplash && (
        <SplashAnimation
          onReveal={handleRevealContent}
          onComplete={handleComplete}
        />
      )}
      <div id="splash-content" className="w-full flex-grow flex flex-col">
        {children}
      </div>
    </>
  );
}
