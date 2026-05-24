"use client";

import { useEffect } from "react";

export function AuthHashRedirect() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || window.location.pathname === "/reset-password") {
      return;
    }

    const params = new URLSearchParams(hash.slice(1));
    if (params.get("type") === "recovery" && params.get("access_token")) {
      window.location.replace(`/reset-password${hash}`);
    }
  }, []);

  return null;
}
