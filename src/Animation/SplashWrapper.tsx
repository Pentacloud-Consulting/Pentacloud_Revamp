"use client";

import React from "react";

export default function SplashWrapper({ children }: { children: React.ReactNode }) {
  return <div className="w-full flex-grow flex flex-col">{children}</div>;
}
