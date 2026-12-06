# BLUSH — Pilates studio website

Public website and private admin dashboard for a fictional pilates studio.

- Frontend: React (JavaScript), Vite, plain CSS, React Router
- Backend: Node.js, Express, MongoDB with Mongoose
- Images: Cloudinary (uploaded through the dashboard, nothing is bundled in the project)
- Login: bcrypt password hash and a JWT in an HTTP-only cookie

```
BLUSH-Fullstack/
  client/   React app (public site at /, dashboard at /admin)
  server/   Express API, models, seed script
```

## Requirements

- Node.js 18 or newer
- A MongoDB database (free MongoDB Atlas cluster, or a local MongoDB)
- A free Cloudinary account

## 1. MongoDB

**Atlas:** create a free cluster, add a database user, allow your IP address under Network Access, then copy the connection string (Connect > Drivers). Add the database name before the `?`, for example `mongodb+srv://user:password@cluster.mongodb.net/blush?retryWrites=true&w=majority`.

**Local:** start MongoDB and use `mongodb://127.0.0.1:27017/blush`.

## 2. Cloudinary

In the Cloudinary dashboard open Settings > API Keys and copy the cloud name, API key and API secret. Images are stored in a folder called `blush`.

## 3. Configure the server

```bash
cd server
cp .env.example .env
```

Fill in `server/.env`:

| Variable | What to put |
| --- | --- |
| `MONGODB_URI` | Your MongoDB connection string |
| `JWT_SECRET` | A long random string, for example the output of `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `CLIENT_URL` | `http://localhost:5173` for development |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | From Cloudinary |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Your admin login (password of at least 8 characters) |

## 4. Install and seed

```bash
cd server
npm install
npm run seed
```

The seed script creates the admin account and the starting content (three classes, three sample testimonials, three membership plans, default hero, about and settings). Running it again is safe: it updates the admin password and only adds content if the lists are empty. Once seeded you can remove `ADMIN_PASSWORD` from `.env`.

```bash
cd ../client
npm install
```

## 5. Run in development

Open two terminals.

```bash
# terminal 1
cd server
npm run dev        # http://localhost:5000

# terminal 2
cd client
npm run dev        # http://localhost:5173
```

- Website: http://localhost:5173
- Dashboard: http://localhost:5173/admin

The Vite dev server forwards `/api` calls to the backend, so the login cookie works without extra CORS setup.

## 6. Run in production

```bash
cd client
npm run build
cd ../server
NODE_ENV=production npm start
```

When `client/dist` exists, Express serves the website and the API from the same address (http://localhost:5000). Keep both on the same domain so the secure login cookie works. Use HTTPS in production.

## Using the dashboard

- **Hero:** heading, supporting text, button label and destination, image. Put a word between asterisks in the heading to set it in the script style: `TURN UP *the* HEAT.`
- **About:** title, description (blank line between paragraphs; the first paragraph is the short intro), image.
- **Classes, Testimonials, Membership:** add, edit, delete and reorder with the arrow buttons. Classes have an image. Mark a plan as featured to show the “Best value” badge.
- **Settings:** studio name, optional logo, email, phone, address, Instagram URL, footer description. These appear in the footer and the final call to action.
- **Images:** choose a file to preview it, then save. Replacing or deleting an image also removes the old file from Cloudinary. Accepted: JPG, PNG, WebP up to 5 MB.

Until an image is uploaded, its place on the website shows a subtle empty area. The seeded prices say “Price TBD” and the testimonials are labelled as samples: replace them from the dashboard.

## API summary

Public: `GET /api/content`

Auth: `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`

Admin (cookie required):

- `PUT /api/admin/hero`, `/about`, `/settings`, and `PUT` / `DELETE` on `.../image` for each (the settings image is the logo)
- `POST /api/admin/classes|testimonials|plans`
- `PUT /api/admin/<list>/reorder` with `{ ids: [...] }`
- `PUT` / `DELETE /api/admin/<list>/:id`
- `PUT` / `DELETE /api/admin/classes/:id/image`

## Notes

- Passwords are hashed with `bcryptjs`, a pure JavaScript bcrypt implementation, so installation needs no native build tools.
- Failed logins are limited to 10 per 15 minutes per IP (kept in memory, reset when the server restarts).
- Fonts (Passion One, DM Sans, Instrument Serif) load from Google Fonts.

## Troubleshooting

- **“Missing environment variables” on start:** `server/.env` is missing or incomplete.
- **Cannot connect to MongoDB:** check the connection string and the Atlas IP allow list.
- **“Image upload failed”:** check the three Cloudinary values.
- **Dashboard redirects to the login page:** sign in again, and make sure the site and API share one origin (use the Vite dev server in development).
