/* Kuwait Hospital – Cleaning Management & Monitoring System: settings
   This is the ONLY file to edit when the flow address or IDs change.
   Nothing here is secret: every check (sessions, PINs, cleaner links, round times)
   runs inside the Power Automate flow, not in the browser. */
window.KHC_CONFIG = {

  /* Power Automate flow "KHC-API" → trigger "When an HTTP request is received"
     (open the flow → click the trigger → copy the HTTP URL and paste it here) */
  API_URL: "https://default7571e4919c534562a9b1e1b1091538.7e.environment.api.powerplatform.com:443/powerautomate/automations/direct/cu/14/workflows/24d64946dee940cdb46b0af113f13755/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=VL08sxJ4MZQPtt_9XOC5D1JGFe28Ez73w1719_DHNAs",

  /* Manager sign-in (Entra ID app registration "KH Cleaning Management") */
  MS_CLIENT_ID: "a251ed92-e414-4022-958a-2563ae7de979",
  MS_TENANT_ID: "7571e491-9c53-4562-a9b1-e1b10915387e",
  REDIRECT_URI: "https://kuwaithospital.github.io/kh-cmms-portal/",

  /* Page the cleaners open from WhatsApp (leave as is unless you move the site) */
  STAFF_PAGE: "https://kuwaithospital.github.io/kh-cmms-portal/staff.html",

  /* Link to the workbook in OneDrive (shown to managers in Management → Data) */
  WORKBOOK_URL: "",

  /* First day the system is in use (yyyy-mm-dd). Reports ignore earlier days.
     Leave empty to count only days that have records. */
  GO_LIVE: "2026-12-01",

  /* Star of the Month: minimum working days in a month to qualify */
  AWARD_MIN_DAYS: 8,

  /* How often an open manager dashboard reloads from the workbook, in seconds.
     Keep it at 300 or more: every reload uses Power Automate actions from your daily allowance. */
  REFRESH_SECONDS: 300
};
