"use client";

import { useState, useEffect } from "react";
import { getDomainName } from "./domain-shared";

export { getDomainName };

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
