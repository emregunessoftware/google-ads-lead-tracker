# Google Ads & Meta Lead Conversion Tracker

Zero-dependency **JavaScript** event attribution library designed for high-converting local service websites. Automatically captures `tel:` click-to-call events, `wa.me` WhatsApp clicks, UTM parameters, and Google Click IDs (`gclid`) with clean `gtag` / `fbq` forwarding.

## Features
- **Automatic `gclid` & UTM Persistence:** Stores ad source parameters in `sessionStorage` across page navigation.
- **One-Line Phone & WhatsApp Tracking:** Attaches listeners to all `tel:` and `wa.me` CTAs without slowing page load.
- **Multi-Platform Dispatch:** Fires structured conversion events to Google Ads (`gtag`) and Meta Pixel (`fbq`).

## Usage
```html
<script src="src/lead-tracker.js" defer></script>
```

## Author
**Emre Güneş** — Software Developer & Digital Advertising Specialist  
Portfolio: [emregunesdigital.com.tr](https://emregunesdigital.com.tr)