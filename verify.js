export async function onRequestGet({ request, env }) {
  if (!env.PAYSTACK_SECRET_KEY) return json({ paid: false, message: "Payment verification is not configured." }, 503);
  const reference = new URL(request.url).searchParams.get("reference");
  if (!reference || !/^[A-Za-z0-9.=\-]+$/.test(reference)) return json({ paid: false, message: "Invalid payment reference." }, 400);
  const response = await fetch("https://api.paystack.co/transaction/verify/" + encodeURIComponent(reference), {
    headers: { Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}` }
  });
  const result = await response.json();
  if (!response.ok || !result.status || !result.data) return json({ paid: false, message: "We could not verify this payment yet." }, 502);
  const tx = result.data;
  const paid = tx.status === "success" && tx.currency === "NGN" && Number(tx.amount) > 0;
  return json({ paid, message: paid ? "Payment verified." : "Payment has not been confirmed as successful." });
}
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json","Cache-Control":"no-store"}})}
