# InstaDL - Next.js Instagram Video Downloader

A production-ready **FastDL-style Instagram downloader** built with Next.js App Router.

## Included features

- Home page downloader form and response cards
- RapidAPI integration through a secure server-side API route
- Multi-language menu (20 locales)
- Clone-style pages: Home, How to Download, FAQ, Blog (with pagination), Contact, Privacy, Terms
- Responsive UI with Tailwind CSS

## 1) Run in VS Code (local development)

1. Open this folder in VS Code.
2. Open the integrated terminal and install dependencies:

```bash
npm install
```

3. Create your env file:

```bash
cp .env.example .env.local
```

4. Put your RapidAPI key into `.env.local`.
5. Start dev server:

```bash
npm run dev
```

6. Open: `http://localhost:3000`

## 2) RapidAPI setup

Use any Instagram downloader API on RapidAPI and set:

- `RAPIDAPI_HOST`
- `RAPIDAPI_ENDPOINT`
- `RAPIDAPI_KEY`

If these env vars are missing, the app returns **mock demo data** for quick UI testing.

## 3) Production build

```bash
npm run build
npm run start
```

## 4) Deploy options

### Deploy to Vercel

1. Push this project to GitHub.
2. Import repo into Vercel.
3. Add all env vars in Vercel Project Settings.
4. Deploy.

### Deploy to VPS (Node 18+)

```bash
npm install
npm run build
PORT=3000 npm run start
```

Use Nginx as reverse proxy and HTTPS.

## 5) Create zip package for real-world use

From project root:

```bash
cd ..
zip -r instadl-nextjs.zip instasdwe -x "instasdwe/node_modules/*" "instasdwe/.next/*"
```

The zip file can be shared or deployed on another machine.

## Important legal note

Only download Instagram content you own or are explicitly authorized to use.
