MOVIE HUB — DEPLOYMENT + GMAIL OTP SETUP
========================================

IMPORTANT
- This project is a starter package. Gmail OTP works only after the project is deployed and the services below are configured.
- Do not put Gmail passwords, Resend API keys, or Redis tokens in index.html.
- Only upload/share movies that you own or are allowed to distribute.

WHAT IS INCLUDED
- index.html: Movie Hub website with Forgot Password form.
- api/admin/forgot-password.js: generates a 6-digit OTP and emails it.
- api/admin/verify-otp.js: checks OTP and stores a securely hashed new password.
- api/admin/login.js: checks the admin password.

STEP 1 — CREATE THE EMAIL SENDER (RESEND)
1. Open https://resend.com/ and create an account.
2. Verify a domain you own in Resend. Email sending from a public Gmail address as the sender is not recommended/usually not permitted; use a verified domain sender such as Movie Hub <no-reply@your-domain.com>.
3. In Resend, create an API key. Keep it private.

STEP 2 — CREATE REDIS STORAGE (UPSTASH)
1. Open https://upstash.com/ and create an account.
2. Create a Redis database.
3. Copy the REST URL and REST token from its REST API section. Keep both private.

STEP 3 — DEPLOY ON VERCEL
1. Create/sign in to https://vercel.com/.
2. Put this whole folder in a GitHub repository, or import the repository into Vercel.
3. In Vercel project Settings → Environment Variables, add:
   ADMIN_EMAIL = mv6687381@gmail.com
   ADMIN_INITIAL_PASSWORD = choose-a-strong-first-password (replace this)
   RESEND_API_KEY = (your private Resend API key)
   RESEND_FROM = Movie Hub <no-reply@your-verified-domain.com>
   UPSTASH_REDIS_REST_URL = (your Upstash REST URL)
   UPSTASH_REDIS_REST_TOKEN = (your Upstash REST token)
4. Redeploy after adding variables.
5. Open the deployed website and test Forgot Password. OTP expires in 5 minutes; resend is limited to once per minute.

IMPORTANT LOGIN NOTE
The current Movie Hub page still contains a browser-only demo admin gate for adding movies. The API login endpoint is included, but the page's add-movie actions and movie list are not yet protected by a server session or shared database. Do not use this as a secure multi-user admin system or store private/unpublished videos here. A production admin panel needs server-side session protection and persistent storage for movie records/files.

IF YOU NEED HELP
Never send anyone your Resend API key, Upstash token, account password, Gmail password, or OTP. Share only screenshots with secret values hidden.
