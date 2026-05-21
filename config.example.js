// config.example.js — copy this to config.js and fill in your values.
// config.js is git-ignored; never commit real URLs to version control.
//
// How to get GOOGLE_FORM_NAME_ENTRY:
//   1. Open your Google Form
//   2. Click ⋮ (three dots) → "Get pre-filled link"
//   3. Type anything in the Name field → click "Get link"
//   4. The URL will contain  &entry.123456789=...  — that number is your entry ID.

window.RSVP_CONFIG = {
  googleFormUrl:       "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform",
  googleFormNameEntry: "entry.XXXXXXXXX"
};
