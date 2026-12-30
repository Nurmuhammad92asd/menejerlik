# Bilim Market pilot

- Entry: main directory and Maktab, MTT, Texnikum directory. Existing Telegram contact confirmation is required on every API request. Do not accept a client-supplied phone number or Telegram ID.
- Administrator: configure MARKET_ADMIN_TELEGRAM_ID as the platform administrator's verified Telegram numeric ID; falls back to existing AI_ADMIN_TELEGRAM_ID. Never expose these values to the browser.
- Listings require the existing active institutional profile and authorization to publish. Verify permission before approving, disallow child faces, personal names/contact details, regulated or unsafe items, and misleading listings.
- All UZS offers and reservations are explicitly nonbinding trial requests; no payment, fee, balance, escrow, settlement, delivery confirmation or real sale is enabled. Separate adult/guardian verification is deferred; do not enable paid transactions before legally compliant consent/verification, payment-provider contract, settlement, dispute and refund rules.
- D1 tables are created on the first authenticated market request. Offers use conditional atomic updates and D1 batch for offer logs. Expiry is applied on the next market request; there is no group-message broadcast.
- 12 listings per page, 1 compressed JPEG at most 160,000 encoded characters; image moderation required. Videos and paid checkout are not implemented. Ranking aggregates approved projects by institution; it is not financial turnover.
- Cloudflare worker deployment is required. Vercel route is a deliberate unavailable response (no D1 connection), directing users to the Telegram app.
