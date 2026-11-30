# MERN Notes Application

A beginner-friendly Notes Application built using MongoDB, Express, React and Node.js.

## Features
- Add a note with a title and content
- View all saved notes
- Delete a note
- Notes are stored in MongoDB
- Simple black-and-white responsive design

## Project structure

```text
mern-notes-app/
├── backend/
│   ├── models/
│   │   └── Note.js
│   ├── routes/
│   │   └── notes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Run the project locally

### 1. Install requirements
Install Node.js and create a MongoDB database using MongoDB Atlas or a local MongoDB server.

### 2. Set up the backend
Open a terminal in the backend folder:

```bash
npm install
```

Create a file named `.env` in the backend folder. Copy the contents of `.env.example` and replace the MongoDB connection string with your own.

Start the backend:

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

### 3. Set up the frontend
Open a second terminal in the frontend folder:

```bash
npm install
```

Create a file named `.env` in the frontend folder and copy the contents of `.env.example`.

Start React:

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## API routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/notes` | Get all notes |
| POST | `/api/notes` | Add a note |
| DELETE | `/api/notes/:id` | Delete a note |

## Deployment

### 1. MongoDB Atlas
- Create a free MongoDB Atlas cluster.
- Create a database user and password.
- In Network Access, allow access from your deployment host. For a simple learning deployment, `0.0.0.0/0` allows connections from any IP; use a restricted IP list when possible.
- Copy the MongoDB connection string and replace the username, password and database name.

### 2. Deploy backend on Render
- Push the complete project to GitHub.
- In Render, create a new Web Service and connect the repository.
- Set the Root Directory to `backend`.
- Build Command: `npm install`
- Start Command: `npm start`
- Add environment variable `MONGO_URI` with your Atlas connection string.
- Optionally set `PORT` only if required; Render provides its own port.
- Deploy and copy the backend service URL.

### 3. Deploy frontend on Vercel
- In Vercel, import the same GitHub repository.
- Set the Root Directory to `frontend`.
- Framework preset: Vite.
- Add environment variable `VITE_API_URL` with the deployed Render backend URL, without a trailing slash.
- Deploy the frontend.

After deployment, open the Vercel URL and test adding, viewing and deleting notes.

**Important:** Do not upload `.env` files or database passwords to GitHub. The `.env.example` files are safe templates; create real `.env` files locally and enter production secrets in the hosting provider's environment-variable settings.
