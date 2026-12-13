# IIUC Campus Workspace

React + Vite + React Router + Tailwind + ShadCN/ui-style components + Firebase (Auth + Firestore). Plain JavaScript.

## 1. Run it on your computer
```bash
npm install        # YES, run this first. The zip has no node_modules folder.
cp .env.example .env   # then paste your Firebase keys into .env
npm run dev        # open the link it prints (http://localhost:5173)
```

## 2. Set up Firebase (once)
1. Firebase Console > create a project > add a **Web app** > copy the config values into `.env`.
2. **Authentication > Sign-in method**: enable **Email/Password** (and **Google** if you want it).
3. **Authentication > Settings > Authorized domains**: add your Vercel domain (for example `your-app.vercel.app`).
4. **Firestore Database** > Create database.
5. **Firestore > Rules**: paste the content of `firestore.rules` and click **Publish**.

## 3. Deploy to Vercel
1. Push the project to GitHub (`.env` is ignored by `.gitignore`).
2. Vercel > Add New Project > import the repo. Framework: Vite. Build: `npm run build`. Output: `dist`.
3. Project Settings > **Environment Variables**: add the six `VITE_FIREBASE_*` values from `.env.example`. Redeploy.
4. `vercel.json` makes `/login`, `/dashboard`, `/notes` work when you refresh the page.

## 4. Check on the live site
- `/` opens; `/dashboard` and `/notes` send you to `/login` when signed out.
- Register with `you@iiuc.ac.bd` > open the email link > sign in > Dashboard opens.
- A non-`@ac.bd` email is refused. An unverified email cannot enter.
- Add, edit, delete a note. Sign out, then open `/notes`: it must redirect to login.
- A random address like `/abc` shows the 404 page.

## How notes are stored
One collection `notes`; each document has only `title`, `content`, `userId`, `createdAt`.
The course place is kept inside `title` as `Faculty / Department / Semester / Course :: your title`,
so no extra fields are needed. The app splits it again for display.

## Where the course data comes from
`src/data/catalogue.js` is generated from your docx file. Edit that file to change courses.
