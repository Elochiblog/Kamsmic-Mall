/** Records a lead in GA4 and Meta when someone sends an enquiry or taps WhatsApp. */
export function trackLead(source: string) {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  };
  w.gtag?.("event", "generate_lead", { method: source });
  w.fbq?.("track", "Lead", { content_name: source });
}
