// src/lib/fbq.ts
declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
  }
}

export function fbq(...args: any[]) {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq(...args);
  } else {
    if (import.meta.env.DEV) {
      console.debug("[fbq] Pixel not ready yet", args);
    }
  }
}

// Event helpers
export function trackPageView() {
  fbq("track", "PageView");
}

export function trackViewContent(data?: Record<string, any>) {
  fbq("track", "ViewContent", data);
}

export function trackLead(data?: Record<string, any>) {
  fbq("track", "Lead", data);
}

export function trackInitiateCheckout(data?: Record<string, any>) {
  fbq("track", "InitiateCheckout", data);
}

export function trackAddPaymentInfo(data?: Record<string, any>) {
  fbq("track", "AddPaymentInfo", data);
}

export function trackPurchase(data: {
  value: number;
  currency: string;
  content_ids?: string[];
  content_type?: string;
  event_id?: string;
}) {
  const { event_id, ...rest } = data;
  if (event_id) {
    fbq("track", "Purchase", { ...rest, event_id });
  } else {
    fbq("track", "Purchase", rest);
  }
}
