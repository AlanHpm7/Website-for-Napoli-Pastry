/*
  SITE SETTINGS. Fill these in as the owner confirms them.
  Anything left empty ("") is hidden on the website automatically, so nothing ever shows as missing.
  After editing, bump the ?v= number on the <script> tags in index.html so phones load the new version.
*/
const SITE = {
  // Phone number customers can call. Example: "519-555-0123". Empty = no call buttons shown.
  phone: "",

  // Full links. Example: "https://instagram.com/napolicakebaklava". Empty = hidden.
  instagram: "https://www.instagram.com/napolicakebaklava/",
  facebook: "https://www.facebook.com/share/1FAkvQMS3Q/",
  tiktok: "",

  // Link to the shop's Google reviews (from the Google Business Profile: "Ask for reviews" / "Share review form").
  // Empty = the reviews button is hidden.
  googleReviews: "",

  // Email for questions. Empty = hidden.
  email: "",

  // Napoli Members sign-up (the Google Form). Empty = the Members section is hidden.
  membershipForm: "https://docs.google.com/forms/d/e/1FAIpQLSeYWGq8cvJdWmJ9r4Ibv9T-mTH241zkIYiEVtfqM2SQpojGHg/viewform",
  // The welcome offer shown on the website. Keep it the same as OFFER in marketing/membership/build-membership-form.gs
  memberOffer: "a free sweet with any coffee",

  // Opening day, written as YYYY-MM-DD. Example: "2026-12-20".
  //   Empty           -> the site says "Opening soon"
  //   A future date   -> the site says "Opening December 20"
  //   Today or past   -> the site shows live hours ("Open now" / "Closed now")
  openingDate: "",

  // Opening hours, 24-hour clock, Cambridge time: [open, close]. Use null for a day the shop is closed.
  hours: {
    mon: [9, 19], tue: [9, 19], wed: [9, 19], thu: [9, 19], fri: [9, 19],
    sat: [10, 18],
    sun: [10, 17]
  },

  // Set to false to hide all prices (for example, if they aren't confirmed yet).
  showPrices: true
};
