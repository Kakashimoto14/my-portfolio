# Aaron Obsanga, portfolio

Source for [kashimoto.xyz](https://kashimoto.xyz). Next.js App Router, React 19, TypeScript and Tailwind CSS 4. Every page is static except the contact endpoint.

## Run it

Needs Node 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck && npm test
```

The build downloads the Archivo font from Google Fonts once and serves it from your own domain.

## Change the content

| What | Where |
| --- | --- |
| Projects, screenshots, links | `data/projects.ts` and `public/projects/` |
| Name, email, social links, resume | `data/site.ts` |
| Hero phones, folder order, services, steps and hiring answers on the home page | `data/home.ts` |
| Link preview images, 1200 × 630, one per project plus `home.jpg` | `public/og/` |
| Rows in the tools table | `lib/stack.ts` (the marks come from each project's `stack`) |

`resume` and `linkedin` in `data/site.ts` are `null`, and their links stay hidden until you set them.

## Contact form

The form posts to `app/api/contact/route.ts`, which sends through [Resend](https://resend.com/docs/api-reference/emails/send-email). Copy the names from `.env.example` into Vercel, under Project Settings, Environment Variables, then redeploy:

- `RESEND_API_KEY`
- `CONTACT_FROM`, an address on a domain verified in Resend
- `CONTACT_TO`, the inbox that receives messages

Until all three are set, the form offers to open the message in the visitor's email app.

Requests are validated on the server, limited to 5 per IP address every 10 minutes, and must come from this site. The limit is kept in memory per server instance, so it slows casual abuse and is not a hard global cap. Use a shared store such as Redis if you need one.

## Layout

The home page scrolls, from the hero to the project folder, two working demos, services, process and contact. The pay demo runs `lib/pay.ts`, a port of SuweldoPulse's pay rules, and the timetable demo runs `lib/solver.ts`. The Work, project and About pages mark their root with `data-fit`: from 1024 × 688 up each is a single screen that does not scroll. Smaller or zoomed windows switch to normal scrolling. The breakpoint is the `fit` variant in `app/globals.css`.

## Motion

Animations follow the visitor's reduced-motion setting, and the "Motion on" switch turns them off for good on that browser. The glowing words are drawn with WebGL in `components/motion/LightField.tsx`; without WebGL they fall back to a still gradient.
