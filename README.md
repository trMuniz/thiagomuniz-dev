# thiagomuniz.dev

Personal site of Thiago Muniz — Java Software Engineer · QA Automation Engineer, Orlando, FL.

Bilingual (EN `/`, PT `/pt`) Next.js site: about, stack, experience highlights, featured
projects, blog, and a contact form (`/api/contact`, Resend + Telegram alert).
Resume served at `/resume.pdf`.

## Contact form setup (free)

Email delivery uses [Resend](https://resend.com) free tier, server-side, sending
from `contact@thiagomuniz.dev` to the owner's inbox with the visitor's address as
`reply_to`. Visitors never see the destination inbox or phone number. Telegram
receives the full message as an alert; email is the archive copy.

1. At resend.com, add and verify the `thiagomuniz.dev` domain (add the DKIM/SPF
   DNS records Resend shows at the domain's DNS provider), then create an API
   key with Sending access.
2. Set env vars in Vercel — see `.env.example`:
   `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`.
3. Redeploy and submit a test message on the site.

## Develop

```bash
npm install
npm run dev
```

## Deploy

Pushes to `main` deploy automatically to Vercel, serving https://www.thiagomuniz.dev.
