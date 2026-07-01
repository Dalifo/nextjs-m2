export function register() {
  if (process.env.NODE_ENV === "development") {
    console.log("[instrumentation] registered");
  }

  if (process.env.SENTRY_DSN) {
    console.log(
      "[instrumentation] SENTRY_DSN detected; initialize Sentry or OpenTelemetry here in a production integration.",
    );
  }
}
