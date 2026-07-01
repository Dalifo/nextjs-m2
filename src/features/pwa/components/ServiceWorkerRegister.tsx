"use client";

import { useEffect } from "react";

export function ServiceWorkerRegister() {
  useEffect(() => {
    if (
      process.env.NODE_ENV !== "production" ||
      !("serviceWorker" in navigator)
    ) {
      return;
    }

    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        console.log("[pwa] service worker registered", registration.scope);
      })
      .catch((error: unknown) => {
        console.error("[pwa] service worker registration failed", error);
      });
  }, []);

  return null;
}
