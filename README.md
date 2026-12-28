# House Warming Ceremony Invitation (గృహ ప్రవేశ ఆహ్వానము)

A mobile-first, shareable bilingual (**English & తెలుగు**) web invitation for a House Warming Ceremony (*Gruha Pravesham*).

## Features

- Instant **English / తెలుగు** language switcher (saved in browser)
- Traditional Maroon & Gold festive design with Telugu & English Google Fonts
- Live countdown timer to the Muhurtham
- Event schedule cards
- Venue address with one-tap **Google Maps** directions
- **Add to Google Calendar** button
- One-tap **Call**, **WhatsApp**, and pre-filled **WhatsApp RSVP**
- **Share Invitation** button (native share sheet or copy-link fallback)
- Open Graph meta tags for clean WhatsApp/social previews

## How to Customize

Open [`script.js`](script.js) and update the `EVENT_CONFIG` object at the top of the file:

- `eventStartISO` / `eventEndISO` — Event date & time (keep `+05:30` for IST)
- `mapsUrl` — Your Google Maps link
- `rsvpWhatsAppNumber` — WhatsApp number for RSVP (country code + number, no `+` or spaces)
- `contacts` — Host names and phone numbers
- `i18n.en` and `i18n.te` — Family name, address, timings, and messages in English and Telugu

## How to Publish & Share

1. **Netlify / Vercel (Recommended for private repos):** Connect this repository and deploy as a static site (no build command needed).
2. **GitHub Pages:** Make the repository public in GitHub Settings, then go to **Settings → Pages → Deploy from a branch (`main` / `/ (root)`)**.

Once deployed, simply share the live URL with your friends and family on WhatsApp!