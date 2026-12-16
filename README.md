# Rainmakers

Single-page React and Vite website for Rainmakers, a Sri Lankan sales technology and inbound and outbound sales outsourcing company. The production build prerenders the landing page to static HTML and hydrates it in the browser. The hero uses a lightweight animated SVG wave visual that pauses outside the viewport and remains static for reduced-motion users.

## Run locally

Use Node.js 20.17+ or a maintained Node.js LTS release.

```sh
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Chat and hosting

Run `npm run build` and then `npm start` from the project root. The Node server serves `dist/` and POST `/api/chat` on `PORT` (default 3000). Deploy both `dist/` and `.server/` with package.json, package-lock.json and production dependencies. Static hosting alone supports the WhatsApp fallback.

Set `OPENROUTER_API_KEY` or `OPENAI_API_KEY` in the server environment for production. OpenRouter takes precedence when both are set. Vite development and preview also read either key from an untracked `.env.local`. Restart after setting the key. Never use a VITE_ prefix for secrets. With no key, preset topics still show website information and provide WhatsApp contact.

Free-text questions and up to two preceding visitor questions are sent to the configured AI provider to select relevant website answers. The server accepts up to 500 characters per message, 8 KiB per request and ten requests per minute per connecting IP per process. Behind a reverse proxy, configure a trusted client IP and shared rate limiting at the gateway before scaling beyond a single process. The server ignores forwarded IP headers.

## Contact form

The form validates the enquiry in the browser and opens a prefilled WhatsApp draft. The visitor reviews and sends the message in WhatsApp. No contact endpoint is needed.

## Owner inputs and deployment checks

- Supply the approved full brief PDF, visual references and logo files. The current copy follows the supplied development prompt and the site displays the company name as text. Place the approved logo variants in `public/` and set `VITE_LOGO_LIGHT` and `VITE_LOGO_DARK` to their public paths.
- Confirm the production HTTPS origin and set `SITE_ORIGIN` to generate canonical metadata, absolute sharing URLs and the sitemap. Verify that social crawlers can fetch `social.png`.
- Confirm the official email if it should be published. The example environment reserves an unpublished value. Confirm any commercial limitations or service conditions before publishing them.
- Run the production build and preview. Check widths 320, 375, 768, 1024, 1440 and 1920 px. Test navigation, keyboard focus and Escape in the mobile dialog, the FAQ, all WhatsApp destinations, reduced motion, and the WebGL fallback. Run an automated accessibility audit and Lighthouse against the production preview.
- Apply the supplied `_headers` file on a compatible static host or translate it to the chosen host's configuration. Verify security and cache headers on the served URL.

## Verification environment

The managed workspace currently has no package lock or installed dependencies. npm runs in offline mode by default. The offline install reports ENOTCACHED for the registry metadata for @eslint/js. An online probe using a one-command override reports ECONNREFUSED at 127.0.0.1:9. Global npm configuration was preserved. To complete verification, run npm install in an environment with approved registry access or a populated compatible cache, preserve the generated package-lock.json, and run the type check, lint, build and preview commands above. Confirm the preview serves the prerendered page before starting browser checks.
"# web" 
