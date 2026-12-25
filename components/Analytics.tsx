import { SITE } from '@/content/site';

const MEASUREMENT_ID = 'G-W6YZKWWC3N';

/** The EEA, the UK and Switzerland, where analytics cookies need consent first. */
const NO_COOKIES_IN = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IS', 'IE', 'IT',
  'LV', 'LI', 'LT', 'LU', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'GB', 'CH',
];

const NO_ADS = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };

/** Skips local previews, and waits for the page to finish loading before fetching Google's script. */
const START = `if (location.origin === '${SITE.url}') {
  window.dataLayer = [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('consent', 'default', ${JSON.stringify({ ...NO_ADS, analytics_storage: 'granted' })});
  gtag('consent', 'default', ${JSON.stringify({ ...NO_ADS, analytics_storage: 'denied', region: NO_COOKIES_IN })});
  gtag('js', new Date());
  gtag('config', '${MEASUREMENT_ID}', { allow_google_signals: false, allow_ad_personalization_signals: false });
  addEventListener('load', function () {
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}';
    document.head.appendChild(script);
  });
}`;

export function Analytics() {
  return <script dangerouslySetInnerHTML={{ __html: START }} />;
}
