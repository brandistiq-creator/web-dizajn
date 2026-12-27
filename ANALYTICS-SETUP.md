# Google Analytics 4 setup

The site currently contains no Google Analytics, Google Tag Manager, Meta Pixel or advertising tracking code. Analytics is therefore not active by default.

To enable GA4 after creating a GA4 web data stream:

1. Copy the Measurement ID (format `G-XXXXXXXXXX`).
2. In Netlify, open the site settings and add an environment variable named `PUBLIC_GA_MEASUREMENT_ID` with that ID.
3. Trigger a new deploy.
4. Verify the consent banner appears on a fresh browser session. `Samo nužni` must keep GA4 disabled; `Prihvaćam analitiku` enables it.
5. Test the choice in GA4 Realtime and inspect browser storage/network requests.

The consent choice is stored in local browser storage. The analytics library is not loaded until affirmative consent. The footer provides a way to reopen the consent banner. If the variable is absent, no analytics script or consent banner is rendered and the cookie policy states that analytics is not configured.

Do not add Meta Pixel, Google Ads tags, embedded video or other third-party tracking without updating the privacy/cookie notices and consent controls first.
