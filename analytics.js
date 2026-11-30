/* ─────────────────────────────────────────────────────────────
   Factorial Studio — site analytics

   GA4 Measurement ID lives HERE ONLY. Every page loads this one file.

   GA4 loads on every page, straight away, with no consent banner
   (owner's decision, 2026-11-30; the banner that gated it since
   2026-10-29 was removed). Ad storage stays denied: the site shows
   no ads. Lead events are sent as soon as a form reports success.
   ───────────────────────────────────────────────────────────── */

var GA_MEASUREMENT_ID = 'G-BT9PWTTM6P';

(function () {
  'use strict';

  if (!/^G-[A-Z0-9]{6,}$/i.test(GA_MEASUREMENT_ID)) return;

  // The banner's stored answer is no longer used; clear it so it does not linger.
  try { localStorage.removeItem('fs-consent'); } catch (e) {}

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('consent', 'default', {
    analytics_storage: 'granted', ad_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied'
  });
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
  document.head.appendChild(s);

  // A form told us it submitted successfully:
  //   document.dispatchEvent(new CustomEvent('fs:lead', {detail:{form:'teardown'}}))
  document.addEventListener('fs:lead', function (e) {
    var which = (e && e.detail && e.detail.form) || 'unknown';
    gtag('event', 'generate_lead', { form_id: which, page_path: location.pathname });
  });
})();
