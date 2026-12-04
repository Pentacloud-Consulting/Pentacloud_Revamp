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
