# Global Cycle Store

Landing page and SMS inquiry backend for Global Cycle Store.

## Structure

- Frontend (`src/`): React + Vite + Tailwind CSS v4
- Backend (`Backend/`): Express 5 + Twilio SMS endpoint (`POST /send-sms`)

## Frontend Setup

```bash
npm install
npm run dev
```

Build and lint:

```bash
npm run lint
npm run build
```

Optional environment variable (copy `.env.example` to `.env`):

```env
VITE_API_URL=https://cycle-store-q95c.vercel.app/send-sms
```

## Backend Setup

```bash
cd Backend
npm install
npm start
```

Required environment variables (copy `Backend/.env.example` to `Backend/.env`):

```env
PORT=5000
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE=+1234567890
MY_PHONE1=+919999999999
# Optional additional recipients
MY_PHONE2=
MY_PHONE3=
MY_PHONE4=
# Optional comma-separated allowed CORS origins
ALLOWED_ORIGIN=https://your-frontend-domain.com
```
