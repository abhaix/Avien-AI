This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# avienai_test

## Consultation booking setup

The About page booking calendar saves requests to the Firestore collections
`consultationBookings` and `consultationSlots`. Manage requests at
`/admin/bookings`.

Before using the booking admin in a deployment:

1. Enable **Email/Password** under Firebase Authentication sign-in providers and
   create an account for each staff member who should manage bookings.
2. Copy the staff account's Firebase Authentication UID and set the server
   environment variable `ADMIN_FIREBASE_UIDS` to the allowed UID or a
   comma-separated list of allowed UIDs. Do not expose this variable with a
   `NEXT_PUBLIC_` prefix.
3. Configure the existing `NEXT_PUBLIC_FIREBASE_*` client settings and
   `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, and
   `FIREBASE_PRIVATE_KEY` server credentials in the deployment environment.
   The client and server project IDs must match.
4. Restart the local server or redeploy after setting environment variables.

Booking requests are pending until an admin confirms or cancels them. The admin
page provides the request details and a mail link for follow-up. Confirmation
does not currently send an automatic email or calendar invitation. Open weekday
slots are generated for the next 90 days; edit `lib/booking-config.js` to change
the offered times or time zones.

In the admin page, **Manage unavailable dates** can block every open time on a
date or one specific time when a booking came through another channel. Existing
customer requests are preserved. Manually blocked times can be reopened from
the same control. The About page checks Firestore when it loads or changes
months.
