"use client";

import { useState, useEffect } from "react";

export function getDomainName(host?: string): string {
  if (typeof window !== "undefined") {
    const hostname = window.location.hostname.toLowerCase();
    if (hostname.includes("pentacloud.si")) {
      return "pentacloud.si";
    }
    return "pentacloud.me";
  }

  if (host && host.toLowerCase().includes("pentacloud.si")) {
    return "pentacloud.si";
  }

  return "pentacloud.me";
}

export function useDomain() {
  const [domain, setDomain] = useState<string>("pentacloud.me");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setDomain(getDomainName());
    }
  }, []);

  const isSi = domain === "pentacloud.si";
  const isMe = domain === "pentacloud.me";
  const baseUrl = `https://${domain}`;

  return {
    domain,
    isSi,
    isMe,
    baseUrl,
  };
}
