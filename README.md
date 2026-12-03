# FusionFad

FusionFad is a fashion discovery board and editorial magazine built with Next.js 16, React 19, Tailwind CSS, GSAP, Motion, Firebase Authentication, MongoDB, and Cloudflare R2.

## Local setup

```bash
npm install
copy .env.example .env.local
npm run dev
```

The visual site works without service credentials. Google sign-in, persistent posts/saves, R2 uploads, and MongoDB journal content become active after `.env.local` is configured.

## Services

### Firebase Google login

1. Create a Firebase project and Web app.
2. In Authentication, enable the Google provider.
3. Add the site domains under Authentication → Settings → Authorized domains.
4. Copy the Web app values into the `NEXT_PUBLIC_FIREBASE_*` variables.
5. Set `FIREBASE_ADMIN_PROJECT_ID` to the same project ID. The server verifies Firebase ID tokens against Google's public certificates; the current sign-in flow does not need a service-account private key. If you add privileged Auth API operations, configure the server-only client email and private key together, or use Application Default Credentials.
6. Set `MONGODB_URI` and optionally `MONGODB_DB`. Sign-in loads the seller profile from MongoDB, so the database must be available to complete account setup.

For local development, explicitly add `localhost` under authorised domains. For production, add `fusionfad.com` and `www.fusionfad.com`. After changing `.env.local`, restart the development server. Use **Continue with Google** on the Board, choose an account, and create a seller profile. Reload to check that the account remains signed in, then sign out.

### MongoDB

Set `MONGODB_URI` to an Atlas or self-hosted connection string. FusionFad uses these collections:

- `users` for Google-linked seller profiles
- `posts` for board metadata and R2 object keys
- `saves` for each account’s saved posts
- `articles` for published Journal stories

Journal documents use the `Article` shape from `lib/data.ts`, plus `status: "published"` and an optional `publishedAt` date. When the collection is empty or MongoDB is not configured, the bundled editorial stories are used.

### Cloudflare R2

Create an R2 bucket, an S3 API token with object read/write permission, and either a custom public domain or an `r2.dev` public URL. Add those values to the `R2_*` variables.

The browser uploads directly to a short-lived signed PUT URL. Configure the bucket CORS policy for the production origin and local development:

```json
[
  {
    "AllowedOrigins": ["https://fusionfad.com", "http://localhost:3000"],
    "AllowedMethods": ["PUT"],
    "AllowedHeaders": ["content-type", "cache-control"],
    "ExposeHeaders": ["etag"],
    "MaxAgeSeconds": 3600
  }
]
```

Images are limited to 20 MB and videos to 200 MB. The API validates Firebase tokens, file types, sizes, object ownership, and post ownership before writing metadata or deleting objects.

## Commands

```bash
npm run dev
npm run build
npm start
```
