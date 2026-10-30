/**
 * Conversion tracking.
 *
 * Vercel Analytics gives pageviews only — there was previously no way to see
 * how many visitors actually made contact. These fire on the two actions that
 * matter commercially.
 */

declare global {
  interface Window {
    plausible?: (
      event: string,
      options?: { props?: Record<string, string | number | boolean> }
    ) => void;
  }
}

export type ConversionEvent =
  | "Contact Form Submitted"
  | "WhatsApp Clicked"
  | "Quote Estimated"
  | "Phone Clicked";

/** Safe to call anywhere: a no-op if the script is blocked or still loading. */
export function track(
  event: ConversionEvent,
  props?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  try {
    window.plausible?.(event, props ? { props } : undefined);
  } catch {
    // Never let analytics break a user action.
  }
}
