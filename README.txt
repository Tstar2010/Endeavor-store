ENDEAVOR — CLOUDFLARE PAGES STORE

CONTENTS
- index.html, styles.css, app.js, config.js
- assets/ product and temporary hero images
- functions/api/initialize.js and verify.js (Cloudflare Pages Functions)
- success.html

PRODUCTS / CATALOGUE
The customer-facing catalogue is in config.js. The trusted server-side prices, sizes and colour choices are in functions/api/initialize.js. Keep these matching whenever products change.

All products currently use sizes S, M, L, XL, XXL.
Prices:
- SWAG THE RIGHT WAY TEE — NGN 15,000
- ENDEAVOR LEGACY POLO — NGN 32,500
- ENDEAVOR SWAG THE RIGHT WAY POLO — NGN 35,000
- ENDEAVOR FIRST LADY POLO — NGN 34,500
- ENDEAVOR ANGELLIC REBELLION JOGGER SHORTS — NGN 17,500

COLOUR OPTIONS
- SWAG THE RIGHT WAY POLO: Green, Blue, Red
- FIRST LADY POLO: Black & White, Pink & White, Pink & Black
- ANGELLIC REBELLION SHORTS: Black, Red, Blue

The shorts now have black, red and blue generated colourway mockups based on the supplied grey reference. Confirm the production garment colours and print placement against the final samples before launch. The Legacy Polo currently has no product photo in the supplied files.

HOMEPAGE
The home screen is fixed to one viewport. Visitors can use EXPLORE COLLECTION or the menu to open Products, About or Contact. The current hero image is temporary; replace assets/hero-temporary.webp with the official photoshoot image later, keeping the same filename or updating the CSS path.

DEPLOYMENT / PAYMENTS
Upload the CONTENTS of this folder to the existing GitHub repository, preserving the functions/api folder structure. Cloudflare Pages build settings for this static site: Framework preset None, build command blank, build output directory ., root directory blank.

Set PAYSTACK_SECRET_KEY as an encrypted Cloudflare Pages secret under Settings > Variables and Secrets. Never place a secret key in config.js, app.js, or any public file. Use a test secret key first, managed by an eligible adult/guardian merchant account. Test checkout before any live launch. The payment initialization function calculates totals from its own server-side catalogue.

The starter still does not provide permanent order storage or automatic store-owner notifications/email receipts. Verify successful transactions in the Paystack dashboard before fulfilment.

CONTACT
Replace YOUR-EMAIL@example.com in config.js with the store contact email before launch.
