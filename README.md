# Shree Durga Enterprise Website

A responsive React and TypeScript website for Shree Durga Enterprise, an RO water purification service in Asansol, West Bengal. The enquiry form uses Redux Toolkit and opens a pre-filled WhatsApp message.

Styling uses Tailwind CSS v4 through its Vite plugin; application styles are utility classes in the React components.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Development

```sh
npm install
npm run dev
```

## Checks and production build

```sh
npm run lint
npm run build
npm run preview
```

## Business details

- Phone: `082933 64040`
- Address: SB Gorai Rd, Master Para, Islampur, Chelidanga, Asansol, West Bengal 713301
- Google Business Profile listing name: `SD RO SERVICE`
- Google reviews are loaded from the verified Business Profile through a server-side Vercel function.

## Google Business Profile reviews on Vercel

The `/api/reviews` function fetches and paginates the location's reviews from the official Business Profile API. The carousel displays each review's author, rating, text, and date, plus the Google profile photo when available (otherwise the author's initial). If the API is unavailable, the carousel uses the review text supplied by the business; ratings not present in that supplied text are shown as unavailable rather than guessed.

Before deploying:

1. Make sure the Google Business Profile location is verified and the Google Business Profile API is enabled and authorized for your project. The Reviews API requires OAuth scope `https://www.googleapis.com/auth/business.manage`.
2. Set these **server-side** environment variables in the Vercel project settings. Do not use `VITE_` prefixes or commit real credentials:
   - `GOOGLE_BUSINESS_ACCOUNT_ID`
   - `GOOGLE_BUSINESS_LOCATION_ID`
   - `GOOGLE_OAUTH_CLIENT_ID`
   - `GOOGLE_OAUTH_CLIENT_SECRET`
   - `GOOGLE_OAUTH_REFRESH_TOKEN`
3. Deploy to Vercel. The `api/reviews.ts` function serves the reviews endpoint. For local API testing, use the Vercel CLI's `vercel dev` command.

Google's API returns reviews in pages of up to 50; the endpoint follows all page tokens before returning the carousel data. If API access or configuration is unavailable, the page displays an error state rather than invented reviews.

Before publishing, confirm that the enquiry number is WhatsApp-enabled and that the listed services match the business's current offerings.
