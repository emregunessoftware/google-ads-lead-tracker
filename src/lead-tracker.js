/**
 * Google Ads & Meta Lead Conversion Tracker
 * Author: Emre Gunes (https://emregunesdigital.com.tr)
 */
(function () {
  const PARAMS = ["gclid", "fbclid", "utm_source", "utm_medium", "utm_campaign", "utm_term"];

  function captureAttribution() {
    const qs = new URLSearchParams(window.location.search);
    const data = JSON.parse(sessionStorage.getItem("eg_lead_attr") || "{}");
    let updated = false;
    PARAMS.forEach((key) => {
      if (qs.has(key)) {
        data[key] = qs.get(key);
        updated = true;
      }
    });
    if (updated) {
      data.landing_page = window.location.pathname;
      data.captured_at = new Date().toISOString();
      sessionStorage.setItem("eg_lead_attr", JSON.stringify(data));
    }
    return data;
  }

  function dispatchLead(type, target) {
    const attr = captureAttribution();
    const payload = { lead_type: type, target, ...attr };
    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", payload);
    }
    if (typeof window.fbq === "function") {
      window.fbq("track", "Contact", payload);
    }
    window.dispatchEvent(new CustomEvent("eg:lead", { detail: payload }));
  }

  document.addEventListener("DOMContentLoaded", () => {
    captureAttribution();
    document.addEventListener("click", (e) => {
      const link = e.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.startsWith("tel:")) dispatchLead("phone_call", href);
      else if (href.includes("wa.me") || href.includes("whatsapp.com")) dispatchLead("whatsapp_click", href);
    });
  });
})();