# Personal Portfolio Website (Full-Stack)

A full-stack personal portfolio to showcase your projects and skills, with a working contact form backed by a real database.

- **Frontend:** HTML, CSS, vanilla JavaScript (no build step needed)
- **Backend:** Node.js + Express.js (REST API)
- **Database:** MongoDB (via Mongoose)
- **Deployment:** Frontend → Vercel or Netlify · Backend → Render (free) or Heroku

```
portfolio-app/
├── frontend/              # Static site (deploy to Vercel/Netlify)
│   ├── index.html
│   ├── css/style.css
│   ├── js/config.js       # <- set your deployed API URL here
│   ├── js/main.js
│   ├── assets/
│   ├── vercel.json
│   └── netlify.toml
├── backend/                # Express API (deploy to Render/Heroku)
│   ├── server.js
│   ├── seed.js             # populates sample data
│   ├── config/db.js
│   ├── config/auth.js
│   ├── models/             # Mongoose schemas
│   ├── routes/             # projects, skills, contact
│   ├── .env.example
│   └── Procfile
├── render.yaml
└── README.md
```

## 1. Run it locally

### Backend
```bash
cd backend
npm install
cp .env.example .env
# edit .env: set MONGO_URI (get a free cluster at mongodb.com/cloud/atlas)
#            set ADMIN_TOKEN to any long random string
npm run seed     # inserts sample projects + skills
npm run dev      # starts on http://localhost:5000
```

### Frontend
Open `frontend/index.html` directly in a browser, or serve it (recommended, avoids CORS quirks):
```bash
cd frontend
npx serve -l 5500
# visit http://localhost:5500
```
`js/config.js` already points to `http://localhost:5000/api` when running on localhost, so no edits needed for local dev.

## 2. Customize your content

- **Your info:** edit the hero, about, and footer text directly in `frontend/index.html`.
- **Your projects/skills:** either edit `backend/seed.js` and re-run `npm run seed`, or call the API directly (see below).
- **Your photo:** replace `frontend/assets/profile-placeholder.svg` with your own image and update the `<img>` `src` in `index.html`.
- **Social links / email:** update the `href`s in the hero section.

### Adding a project via the API (after deployment or locally)
```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -H "x-admin-token: YOUR_ADMIN_TOKEN" \
  -d '{
    "title": "My Cool App",
    "description": "What it does and why it matters.",
    "techStack": ["React", "Node.js", "MongoDB"],
    "githubUrl": "https://github.com/you/cool-app",
    "liveUrl": "https://cool-app.vercel.app",
    "featured": true
  }'
```

## 3. Deploy the database (MongoDB Atlas — free)
1. Create a free cluster at https://www.mongodb.com/cloud/atlas
2. Create a database user + password
3. Network Access → Allow access from anywhere (0.0.0.0/0) for simplicity
4. Copy the connection string into `MONGO_URI`

## 4. Deploy the backend

### Option A: Render (recommended, free tier, no credit card)
1. Push this repo to GitHub
2. Go to https://render.com → New → Web Service → connect your repo
3. Set **Root Directory** to `backend`
4. Build command: `npm install` · Start command: `node server.js`
5. Add environment variables: `MONGO_URI`, `ADMIN_TOKEN`, `CLIENT_URL` (your frontend URL), `NODE_ENV=production`
6. Deploy. Note your live URL, e.g. `https://your-app.onrender.com`

A `render.yaml` is included so Render can auto-detect this configuration (Render → New → Blueprint).

### Option B: Heroku
```bash
cd backend
heroku create your-portfolio-api
heroku config:set MONGO_URI="your_connection_string" ADMIN_TOKEN="your_token" CLIENT_URL="https://your-frontend-url"
git subtree push --prefix backend heroku main
```

## 5. Deploy the frontend

### Option A: Vercel
```bash
cd frontend
npm i -g vercel
vercel --prod
```
Or via the Vercel dashboard: New Project → import repo → set **Root Directory** to `frontend` → Deploy.

### Option B: Netlify
```bash
cd frontend
npm i -g netlify-cli
netlify deploy --prod
```
Or drag-and-drop the `frontend` folder onto https://app.netlify.com/drop.

### Important: connect frontend to backend
After both are deployed, open `frontend/js/config.js` and replace:
```js
return isLocal ? 'http://localhost:5000/api' : 'https://YOUR-BACKEND-URL.onrender.com/api';
```
with your actual backend URL, then redeploy the frontend. Also update `CLIENT_URL` in your backend's environment variables to match your live frontend URL (needed for CORS).

## 6. Push to GitHub
```bash
cd portfolio-app
git init
git add .
git commit -m "Initial commit: full-stack portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

## API Reference

| Method | Endpoint            | Auth required | Description                  |
|--------|----------------------|----------------|-------------------------------|
| GET    | `/api/health`         | No             | Health check                  |
| GET    | `/api/projects`       | No             | List all projects             |
| GET    | `/api/projects/:id`   | No             | Get one project               |
| POST   | `/api/projects`       | Yes (`x-admin-token`) | Create a project       |
| PUT    | `/api/projects/:id`   | Yes            | Update a project              |
| DELETE | `/api/projects/:id`   | Yes            | Delete a project              |
| GET    | `/api/skills`         | No             | List all skills               |
| POST   | `/api/skills`         | Yes            | Create a skill                |
| POST   | `/api/contact`        | No             | Submit contact form           |
| GET    | `/api/contact`        | Yes            | View submitted messages       |

`x-admin-token` must match the `ADMIN_TOKEN` value set in your backend environment variables.

## Tech notes
- Passwords/tokens are never committed — `.env` is gitignored; only `.env.example` is included.
- CORS is restricted to the `CLIENT_URL` you configure, plus localhost for development.
- Basic rate limiting is applied to all `/api/*` routes to deter spam/abuse on the contact form.
- The frontend gracefully falls back to placeholder content if the API is unreachable, so the site never appears broken to a visitor.

## License
MIT — free to use and adapt for your own portfolio.
