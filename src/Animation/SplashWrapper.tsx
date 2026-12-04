"use client";

import React, { useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import SplashAnimation from "./SplashAnimation";

export default function SplashWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [showSplash, setShowSplash] = useState(false);

  useEffect(() => {
    if (pathname === "/" && !sessionStorage.getItem("splash_shown")) {
      setShowSplash(true);
    }
  }, [pathname]);

  const handleComplete = useCallback(() => {
    sessionStorage.setItem("splash_shown", "true");
    setShowSplash(false);
  }, []);

  return (
    <>
      {showSplash && <SplashAnimation onComplete={handleComplete} />}
      <div className="w-full flex-grow flex flex-col">{children}</div>
    </>
  );
}
