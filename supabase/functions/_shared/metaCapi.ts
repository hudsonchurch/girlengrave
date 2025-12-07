// supabase/functions/_shared/metaCapi.ts
const META_PIXEL_ID = Deno.env.get("META_PIXEL_ID")!;
const META_ACCESS_TOKEN = Deno.env.get("META_ACCESS_TOKEN")!;

// Hash email as recommended by Meta
async function sha256(input: string): Promise<string> {
  const data = new TextEncoder().encode(input.trim().toLowerCase());
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function sendMetaPurchaseEvent(params: {
  eventId: string;               // Stripe payment_intent or session id
  value: number;
  currency: string;
  email?: string;
  ip?: string;
  userAgent?: string;
  contentIds?: string[];
  contentType?: string;
}) {
  const {
    eventId,
    value,
    currency,
    email,
    ip,
    userAgent,
    contentIds = [],
    contentType = "product",
  } = params;

  const user_data: any = {};
  if (email) user_data.em = [await sha256(email)];
  if (ip) user_data.client_ip_address = ip;
  if (userAgent) user_data.client_user_agent = userAgent;

  const body = {
    data: [
      {
        event_name: "Purchase",
        event_time: Math.floor(Date.now() / 1000),
        event_id: eventId,
        action_source: "website",
        user_data,
        custom_data: {
          value,
          currency,
          content_ids: contentIds,
          content_type: contentType,
        },
      },
    ],
  };

  const url = `https://graph.facebook.com/v18.0/${META_PIXEL_ID}/events?access_token=${META_ACCESS_TOKEN}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    console.error("[Meta CAPI] error", res.status, text);
    throw new Error(`Meta CAPI error ${res.status}`);
  }

  console.log("[Meta CAPI] Purchase event sent successfully for event_id:", eventId);
}