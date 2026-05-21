// Runs at Vercel build time — generates config.js from environment variables.
const fs = require("fs");
const c = process.env;

const config = {
  googleFormUrl:              c.GOOGLE_FORM_URL               || "",
  googleFormNameEntry:        c.GOOGLE_FORM_NAME_ENTRY        || "",
  googleFormChoiceEntry:      c.GOOGLE_FORM_CHOICE_ENTRY      || "",
  googleFormPlusOneEntry:     c.GOOGLE_FORM_PLUS_ONE_ENTRY    || "",
  googleFormPlusOneNameEntry: c.GOOGLE_FORM_PLUS_ONE_NAME_ENTRY || "",
  googleFormDietEntry:        c.GOOGLE_FORM_DIET_ENTRY        || "",
  googleFormSongEntry:        c.GOOGLE_FORM_SONG_ENTRY        || "",
  googleFormPhoneEntry:       c.GOOGLE_FORM_PHONE_ENTRY       || "",
  googleFormMessageEntry:     c.GOOGLE_FORM_MESSAGE_ENTRY     || "",
};

fs.writeFileSync("config.js", "window.RSVP_CONFIG=" + JSON.stringify(config) + ";");
console.log("config.js generated.");
