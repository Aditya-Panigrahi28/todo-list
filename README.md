# To-do List App

A full-stack task management application with a React frontend and an Express/MongoDB backend. The repository contains separate frontend and backend applications.

## Features present in the source

- User registration and login.
- JWT access-token and refresh-token authentication.
- Password-change and password-reset flows (password-reset email requires SMTP configuration and the email helper fix noted below).
- Create, view, edit, delete, complete, and reorder tasks.
- Task priorities, categories, due dates, subtasks, search, sorting, filtering, and pagination in the API.
- Dashboard task statistics and priority distribution.
- User profile editing and profile-picture upload through Cloudinary.
- Light/dark theme support in the frontend.

## Technology

**Frontend:** React 18, Vite, React Router, Axios, Tailwind CSS, Recharts, React Icons, React Toastify.

**Backend:** Node.js, Express, MongoDB with Mongoose, JWT, bcryptjs, Nodemailer, Cloudinary, Multer, Helmet, CORS, request rate limiting, and Express validation middleware.

## Repository layout

```text
To-do-list/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Requirements

- Node.js 18 or later (the included Dockerfiles use Node 18).
- npm.
- A MongoDB instance, either local or hosted.

Check your versions:

```bash
node --version
npm --version
```

## Local setup

Run the backend and frontend in two separate terminals.

### 1. Configure and start the backend

From the repository root:

```bash
cd backend
npm ci
```

Create your local backend environment file by copying the example.

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

**macOS / Linux / Git Bash:**

```bash
cp .env.example .env
```

Edit `backend/.env` and supply your own local MongoDB connection string and unique, strong JWT secrets. Keep this `.env` file on your computer; do not commit it.

Start MongoDB before starting the API. With a local MongoDB instance, the example connection string is:

```dotenv
MONGODB_URI=mongodb://localhost:27017/todo-app
```

Start the backend:

```bash
npm run dev
```

The backend listens on port `5000` by default. Its health endpoint is:

```text
http://localhost:5000/api/health
```

### 2. Configure and start the frontend

Open a second terminal at the repository root:

```bash
cd frontend
npm ci
```

Create the frontend environment file.

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

**macOS / Linux / Git Bash:**

```bash
cp .env.example .env
```

The example frontend setting points the browser app to the local API:

```dotenv
VITE_API_URL=http://localhost:5000/api
```

Start Vite:

```bash
npm run dev
```

Open the address printed by Vite. The supplied Vite configuration sets the development port to `3000`:

```text
http://localhost:3000
```

## Backend environment variables

The complete list and placeholder values are in [`backend/.env.example`](backend/.env.example).

| Variable | Purpose |
|---|---|
| `NODE_ENV` | Backend runtime mode. |
| `PORT` | Backend HTTP port. |
| `MONGODB_URI` | MongoDB connection string. |
| `JWT_ACCESS_SECRET` | Signs access tokens. Use a strong, unique secret. |
| `JWT_REFRESH_SECRET` | Signs refresh tokens. Use a different strong, unique secret. |
| `JWT_RESET_SECRET` | Signs password-reset tokens. Use a different strong, unique secret. |
| `JWT_ACCESS_EXPIRE` | Access-token lifetime. |
| `JWT_REFRESH_EXPIRE` | Refresh-token lifetime. |
| `JWT_RESET_EXPIRE` | Reset-token lifetime. |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary account name for profile-image uploads. |
| `CLOUDINARY_API_KEY` | Cloudinary API key. |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret. |
| `EMAIL_HOST`, `EMAIL_PORT` | SMTP server settings for password-reset email. |
| `EMAIL_USER`, `EMAIL_PASSWORD` | SMTP account credentials. Use a provider-issued app password/token where required, not your normal mailbox password. |
| `EMAIL_FROM` | Sender address used for reset email. |
| `FRONTEND_URL` | Frontend base URL used to build password-reset links. |
| `RATE_LIMIT_WINDOW_MS`, `RATE_LIMIT_MAX_REQUESTS` | API rate-limiting settings. |

Cloudinary credentials are needed for profile-picture uploads. SMTP credentials are needed for password-reset email. Do not put either service's credentials in frontend variables: values exposed through Vite's `VITE_` prefix are bundled into browser-side code and are not secret.

Generate separate local JWT secrets rather than using the placeholders in `.env.example`. For example, with Node.js:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Run that command three times and use a different result for each JWT secret.

## API overview

All API paths below are relative to `http://localhost:5000`.

### Health

| Method | Path | Access |
|---|---|---|
| GET | `/api/health` | Public |

### Authentication (`/api/auth`)

| Method | Path | Access |
|---|---|---|
| POST | `/register` | Public |
| POST | `/login` | Public |
| POST | `/refresh-token` | Refresh token required in request body |
| POST | `/logout` | Authenticated |
| POST | `/forgot-password` | Public |
| POST | `/reset-password` | Public, reset token required in request body |

### Tasks (`/api/tasks`)

All task routes require authentication.

| Method | Path | Purpose |
|---|---|---|
| GET | `/` | List tasks; supports query filters, search, sorting, and pagination. |
| POST | `/` | Create a task. |
| GET | `/statistics` | Return task statistics. |
| GET | `/:id` | Get one task. |
| PUT | `/:id` | Update a task. |
| PATCH | `/:id/toggle` | Toggle completion. |
| DELETE | `/:id` | Delete a task. |
| POST | `/reorder` | Save task order. |

### User profile (`/api/users`)

All user routes require authentication.

| Method | Path | Purpose |
|---|---|---|
| GET | `/profile` | Get the current user's profile. |
| PUT | `/profile` | Update username and/or email. |
| PUT | `/change-password` | Change password. |
| POST | `/profile-picture` | Upload a profile image (`profilePicture` multipart field). |
| DELETE | `/account` | Delete the current account. |

## Security and repository hygiene

- `backend/.env` and `frontend/.env` are local-only configuration files and are ignored by the root `.gitignore`.
- The `.env.example` files contain placeholders and are intended to be committed.
- Never commit database credentials, JWT secrets, SMTP credentials, Cloudinary secrets, access tokens, private keys, database dumps, or real user data.
- Keep `package-lock.json` files in version control; do not commit `node_modules/`, build output, or local caches.
- If a secret is ever pushed, revoke or rotate it first. Removing the file in a later commit does not remove it from Git history.

## Known setup / verification notes

- The password-reset mail helper in `backend/utils/emailService.js` currently calls `nodemailer.createTransporter()`. Nodemailer's documented API is `nodemailer.createTransport()`. Correct that call and test SMTP delivery before describing password-reset email as operational.
- The project declares test scripts in its package files, but this source archive did not contain test-suite files. Do not claim automated tests pass until tests have been added and run.
- Dockerfiles and a Compose file are included. The Compose backend service currently sets only `NODE_ENV` and `MONGODB_URI`; configure the remaining backend environment values securely before using the Compose setup for features that require JWT, Cloudinary, or SMTP settings. For a first local run, follow the manual setup above.

## License

No repository-root `LICENSE` file is included. Add a license only after deciding what permissions you want to grant others and confirming you have the rights to license every part of the project. The backend `package.json` contains an `MIT` metadata field, but that is not a substitute for a repository-root license file covering the whole repository.
