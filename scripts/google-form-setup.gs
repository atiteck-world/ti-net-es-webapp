/**
 * Creates the "Ti-Net Service Requests" Google Form + response Sheet
 * and prints the GOOGLE_FORM_REQUEST value for the website.
 *
 * How to use:
 *   1. Go to https://script.google.com → New project (signed in as the Ti-Net Google account).
 *   2. Replace the editor contents with this file, click Save, then Run ▶ "setupRequestForm".
 *   3. Approve the permissions prompt.
 *   4. In the Execution log, copy the GOOGLE_FORM_REQUEST line into .env.local,
 *      and the bare JSON value into your hosting provider's environment variables.
 *
 * The field keys below must match the keys in src/app/api/request/route.ts.
 */
var FIELDS = [
  { key: "reference",   title: "Reference",              type: "text" },
  { key: "service",     title: "Service",                type: "text" },
  { key: "description", title: "Job description",        type: "paragraph" },
  { key: "area",        title: "Town / area",            type: "text" },
  { key: "gpsAddress",  title: "GhanaPost GPS address",  type: "text" },
  { key: "urgency",     title: "Urgency",                type: "text" },
  { key: "date",        title: "Preferred date",         type: "text" },
  { key: "time",        title: "Preferred time",         type: "text" },
  { key: "name",        title: "Customer name",          type: "text" },
  { key: "phone",       title: "Phone",                  type: "text" },
  { key: "whatsapp",    title: "Reachable on WhatsApp",  type: "text" },
  { key: "email",       title: "Email",                  type: "text" },
];

function setupRequestForm() {
  var form = FormApp.create("Ti-Net Service Requests");
  form.setDescription("Filled automatically by the Ti-Net website. Do not share this form publicly.");
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setAllowResponseEdits(false);
  form.setShowLinkToRespondAgain(false);
  try { form.setRequireLogin(false); } catch (e) { /* only exists on Workspace accounts */ }

  // Add questions (all optional free text, so the website's values are never rejected).
  var items = FIELDS.map(function (f) {
    return f.type === "paragraph" ? form.addParagraphTextItem().setTitle(f.title) : form.addTextItem().setTitle(f.title);
  });

  // Link a Google Sheet that collects every response.
  var sheet = SpreadsheetApp.create("Ti-Net Service Requests (responses)");
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());

  // Make sure the form accepts responses (newer Forms have a separate "Published" state).
  form.setAcceptingResponses(true);
  try { if (form.setPublished) form.setPublished(true); } catch (e) { /* older API */ }

  // Discover each question's "entry.NNN" id from a pre-filled link.
  var response = form.createResponse();
  items.forEach(function (item, i) {
    var r = item.getType() === FormApp.ItemType.PARAGRAPH_TEXT
      ? item.asParagraphTextItem().createResponse("__f" + i + "__")
      : item.asTextItem().createResponse("__f" + i + "__");
    response.withItemResponse(r);
  });
  var prefilled = response.toPrefilledUrl();

  var fields = {};
  prefilled.split("?")[1].split("&").forEach(function (pair) {
    var parts = pair.split("=");
    var m = decodeURIComponent(parts[1] || "").match(/^__f(\d+)__$/);
    if (m && parts[0].indexOf("entry.") === 0) fields[FIELDS[Number(m[1])].key] = parts[0];
  });

  var action = form.getPublishedUrl().replace(/\/viewform.*$/, "/formResponse");
  var config = JSON.stringify({ action: action, fields: fields });

  Logger.log("Form editor:     " + form.getEditUrl());
  Logger.log("Responses sheet: " + sheet.getUrl());
  Logger.log("For .env.local, copy this whole line:");
  Logger.log("GOOGLE_FORM_REQUEST='" + config + "'");
  Logger.log("For Vercel (or other host) settings, name: GOOGLE_FORM_REQUEST  value:");
  Logger.log(config);
}
