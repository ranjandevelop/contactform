## Contact Form Setup

The homepage contact form sends submissions to `ranjanwork@gmail.com` through the Resend API.

### 1. Configure email

Edit `.env.local` and replace the placeholder values:

```env
RESEND_API_KEY=re_your_resend_api_key
RESEND_FROM=Contact Form <onboarding@resend.dev>
```

Notes:
- `RESEND_API_KEY` comes from your Resend dashboard.
- `RESEND_FROM` must be a sender address allowed by Resend. For production, use your verified domain in Resend.
- The recipient is hardcoded in the app as `ranjanwork@gmail.com`.

### 2. Run the app

```bash
npm run dev
```

Open `http://localhost:3000`.

### 3. Submit the form

When a user submits the form, the app sends an email containing:
- name
- email
- message

The send logic lives in `app/actions.ts`.
