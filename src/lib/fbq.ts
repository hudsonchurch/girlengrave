// src/lib/fbq.ts
declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
  }
}

<<<<<<< HEAD
// Safe wrapper around window.fbq
=======
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
export function fbq(...args: any[]) {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq(...args);
  } else {
    if (import.meta.env.DEV) {
<<<<<<< HEAD
      console.debug("[fbq] Pixel not ready", args);
=======
      console.debug("[fbq] Pixel not ready yet", args);
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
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
<<<<<<< HEAD
  event_id?: string; // optional for dedupe with CAPI
=======
  event_id?: string;
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
}) {
  const { event_id, ...rest } = data;
  if (event_id) {
    fbq("track", "Purchase", { ...rest, event_id });
  } else {
    fbq("track", "Purchase", rest);
  }
<<<<<<< HEAD
}
=======
}
>>>>>>> 2cb52c2dad64e6e43be47c94661e877bbb927365
