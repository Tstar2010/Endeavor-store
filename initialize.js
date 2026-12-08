// Trusted server-side catalogue. Keep prices, sizes and colour names in sync with config.js.
const SIZES = ["S", "M", "L", "XL", "XXL"];
const CATALOG = {
  "swag-right-way": { name: "SWAG THE RIGHT WAY TEE", price: 15000, sizes: SIZES },
  "legacy-polo": { name: "ENDEAVOR LEGACY POLO", price: 32500, sizes: SIZES },
  "swag-right-way-polo": { name: "ENDEAVOR SWAG THE RIGHT WAY POLO", price: 35000, sizes: SIZES, colors: ["Green", "Blue", "Red"] },
  "first-lady-polo": { name: "ENDEAVOR FIRST LADY POLO", price: 34500, sizes: SIZES, colors: ["Black & White", "Pink & White", "Pink & Black"] },
  "angellic-rebellion-shorts": { name: "ENDEAVOR ANGELLIC REBELLION JOGGER SHORTS", price: 17500, sizes: SIZES, colors: ["Black", "Red", "Blue"] }
};

export async function onRequestPost({ request, env }) {
  if (!env.PAYSTACK_SECRET_KEY) return json({ message: "Online payments are not configured yet." }, 503);
  let body;
  try { body = await request.json(); } catch { return json({ message: "Invalid checkout details." }, 400); }
  const email = String(body.email || "").trim();
  const customer = body.customer || {};
  const items = Array.isArray(body.items) ? body.items : [];
  if (!email || !/^\S+@\S+\.\S+$/.test(email) || !items.length) return json({ message: "Enter a valid email and add at least one item." }, 400);
  let amount = 0; const lines = [];
  for (const item of items) {
    const p = CATALOG[item.id];
    const qty = Math.max(1, Math.min(10, Number(item.qty) || 1));
    const size = String(item.size || "");
    const color = String(item.color || "");
    if (!p || !p.sizes.includes(size)) return json({ message: "One of the selected products or sizes is invalid." }, 400);
    if (p.colors && !p.colors.includes(color)) return json({ message: "Choose a valid colour for each product." }, 400);
    if (!p.colors && color) return json({ message: "Invalid colour selection." }, 400);
    amount += p.price * qty;
    lines.push({ product: p.name, ...(color ? { color } : {}), size, quantity: qty, unit_price: p.price });
  }
  if (amount < 100) return json({ message: "Order total is invalid." }, 400);
  const origin = new URL(request.url).origin;
  const payload = {
    email, amount: String(amount * 100), currency: "NGN",
    callback_url: origin + "/success.html",
    channels: ["card", "bank", "bank_transfer", "ussd"],
    metadata: {
      cancel_action: origin,
      customer: { name: String(customer.name || "").slice(0,100), phone: String(customer.phone || "").slice(0,30), address: String(customer.address || "").slice(0,500) },
      items: lines
    }
  };
  const response = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await response.json();
  if (!response.ok || !data.status || !data.data?.authorization_url) return json({ message: data.message || "Could not start payment. Please try again." }, 502);
  return json({ authorization_url: data.data.authorization_url, reference: data.data.reference });
}
function json(data, status=200) { return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } }); }
