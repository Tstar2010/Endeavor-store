ENDEAVOR — CLOUDFLARE PAGES STORE WITH PAYSTACK CHECKOUT
=========================================================

PAYMENT FLOW
- Product cart and size selection.
- Customer enters name, phone, email and delivery address.
- Website creates a Paystack transaction through a Cloudflare Pages Function.
- Customer pays on Paystack hosted checkout (card, bank, bank transfer, USSD where enabled).
- Customer returns to success.html and the site verifies the transaction server-side.

IMPORTANT ACCOUNT REQUIREMENT
A Paystack merchant account and live payment keys are required to receive real customer payments. Since the store owner is under 18, an adult parent/guardian or legally eligible business owner must set up and manage the merchant/payment account and agree to the provider's terms. Do not falsify age or identity details. You can develop and test with test keys under the responsible adult's supervision.

SETUP BEFORE DEPLOYMENT
1. Update config.js product names, prices, sizes and product images.
2. IMPORTANT: Keep the server-side catalogue in functions/api/initialize.js in sync with config.js. The server catalogue is the trusted price source.
3. Create a Cloudflare Pages project and deploy the contents of this folder.
4. In Cloudflare: Workers & Pages > your Pages project > Settings > Variables and Secrets.
5. Add an encrypted Secret named PAYSTACK_SECRET_KEY. Use the TEST secret key for test mode first. Never put a secret key in config.js, app.js, or any public file.
6. Redeploy after adding the secret.
7. Test the complete checkout using Paystack test credentials before switching to live keys.
8. For live payments, the responsible adult/business owner completes Paystack onboarding and adds the live secret key as an encrypted Cloudflare secret.

PAYMENT SAFETY
- The browser never receives the Paystack secret key.
- The server calculates the order total from its own catalogue.
- The site checks transaction status server-side before showing payment success.
- Do not deliver orders based only on a browser redirect; confirm the payment in the payment dashboard as part of fulfilment.
- This starter does not yet save orders to a permanent order database or send automatic email receipts. Add an order database/email workflow before relying on it for high-volume fulfilment.
- Payment provider charges and eligibility apply; Cloudflare hosting can be free within its plan limits.

EDITING
- assets/hero-temporary.webp: replace with official photoshoot image later.
- config.js: frontend product names, prices, sizes, email and currency display.
- functions/api/initialize.js: trusted server-side product catalogue and prices.
