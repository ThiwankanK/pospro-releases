/* ============================================================================
   Software maker (vendor) profile — Qyntrix IT Solutions
   Shown in: About screen, sign-in / lock screens, sidebar, Settings → About,
   and (optionally) at the bottom of every receipt.

   OFFLINE copies (desktop offline, Android offline) use this file.
   ONLINE shops: the super admin can change everything live in the Platform
   panel → "Maker profile" (no redeploy needed); that overrides this file.
   Logo: brand/qyntrix-mark.png
   ============================================================================ */
window.VENDOR_CONFIG = {
  company: 'Qyntrix IT Solutions',
  tagline: 'Intelligence meets innovation',
  facebook: 'https://web.facebook.com/QyntrixItSolutions',
  website: '',
  owner:   { name: '', phone: '', email: '' },                  // software owner / maker
  support: { name: '', phone: '', whatsapp: '', email: '' },    // main admin / customer support
  bank:    { account: '', name: '', bank: '', branch: '' },    // your bank account — shown on “Pay / renew” (offline copies)
  pricing: '',                                                  // e.g. 'Rs. 1,500 per month or Rs. 15,000 per year' — shown in the terms and on the licence screen
  receiptCredit: true                                           // "Software by …" line on receipts
};
