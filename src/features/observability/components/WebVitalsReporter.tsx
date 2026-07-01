"use client";

import { useReportWebVitals } from "next/web-vitals";

export function WebVitalsReporter() {
  useReportWebVitals((metric) => {
    if (process.env.NEXT_PUBLIC_ENABLE_WEB_VITALS === "false") {
      return;
    }

    console.log("[web-vitals]", {
      name: metric.name,
      value: metric.value,
      rating: "rating" in metric ? metric.rating : undefined,
      id: metric.id,
      navigationType:
        "navigationType" in metric ? metric.navigationType : undefined,
    });
  });

  return null;
}
