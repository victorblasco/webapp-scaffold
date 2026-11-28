# Webapp Scaffold

Skeleton for new web apps: a Rails API with users and login, and a Next.js
frontend with login, an empty Dashboard and Settings (change password).

## Create a new app

```sh
bin/create-app            # asks for the name
bin/create-app "My App"   # or pass it
```

It asks for:

1. An existing GitHub repo (`owner/name`, a URL or just `name` for your user;
   Enter if none). It becomes `origin` and is checked with `gh` (warns if it
   doesn't exist or isn't empty).
2. The repo/folder name, only without a GitHub repo (default: the app name in
   kebab-case). With one, its name is the folder name.
3. The API and frontend ports (default 3000/4000, warning if one is already in use).
4. Whether login is **required** (default) or **optional**; see [Login modes](#login-modes).
   `--login=required|optional` skips the question.

Then it copies this repo to `../<repo>` and renames every placeholder after the
app name (`webapp-scaffold`, `webapp_scaffold`, `WebappScaffold`, `Webapp Scaffold`):
Rails module, database names, Docker Compose project, localStorage keys and
the app name shown in the UI. Last, it opens a page in your browser to pick the
colours (primary, secondary and base gray: a Tailwind palette or any hex) with a
live preview of the login and the app in light and dark. `--colors=indigo,violet,zinc`
skips the page. The ports go into `backend/.env` (`API_PORT`, `CORS_ORIGINS`),
`frontend/.env.local` (`NEXT_PUBLIC_API_URL`) and the frontend's `npm run dev`.
The scaffold itself is left untouched.

## Stack

| | |
|---|---|
| `backend/` | Rails 7.1 API-only, Ruby 3.2.3, Postgres 16, all run through Docker + `make` |
| `frontend/` | Next.js 14 (Pages Router, static export), Tailwind + Tremor, i18next (en/es), light/dark theme |

## Run

```sh
# Backend → http://localhost:3000 (set API_PORT in backend/.env to change it)
cd backend
make setup     # create, migrate and seed the DB
make run
make rspec     # tests

# Frontend → http://localhost:4000
cd frontend
npm install
npm run dev
```

The seed creates a verified admin; see `backend/db/seeds.rb` for the
credentials and change the password in Settings after the first login.
To change ports later: `API_PORT` and `CORS_ORIGINS` in `backend/.env` together
with `NEXT_PUBLIC_API_URL` in `frontend/.env.local`, and `-p` in `frontend/package.json`.

## Login modes

| | required (default) | optional |
|---|---|---|
| Signed out | the login page stands in for every page | pages are public; sign in from the sidebar ("Sign in" opens the form in place) |
| Private pages | all of them | the ones that set `requiresAuth` (Settings); signed out they show a sign-in form instead |
| Signup | the account waits for an admin to verify it | the account is verified and signed in straight away |

Two settings decide it, and `bin/create-app` sets both: `LOGIN_REQUIRED` in
`frontend/src/app/constants/app.ts` and `config.x.verify_signups` in
`backend/config/application.rb`. Change them together to switch an app later.

## Auth

- `has_secure_password` (bcrypt) and a per-user `api_key` token, sent as the
  `X-Auth` header. No sessions or cookies.
- `POST /api/auth/signup` creates an **unverified** user. They can't log in
  (403) or use the API until an admin verifies them: `POST /api/admin/users/:id/verify`, or
  `make console` → `User.find(id).update!(verified_at: Time.current)`. With
  `config.x.verify_signups = false` (login optional) the user is verified on
  signup, and the response carries their `api_key`.
- `POST /api/auth/login` returns the user plus `api_key`. The key is kept across
  logins, so several devices can share it. `POST /api/auth/logout` clears it,
  which signs out every device.
- `PUT /api/auth/password` changes the password. A wrong current password
  returns 422, not 401, so the frontend doesn't treat it as a sign-out.
- `PATCH /api/locale` saves the UI language.
- `GET /api/admin/users` lists users (admins only, 403 otherwise).
- `FAKE_AUTH=true` (the default in `backend/.env`) makes login accept any
  password for an existing user, so you can sign in as anyone while developing.
  It only takes effect in development: tests ignore it, and the app refuses to
  boot with it in production.
- The frontend stores the user in localStorage. Any 401 from the API signs the
  user out (`services/api.ts`).

## Where to add things

- **Backend endpoint:**
  - add a controller under `app/controllers/api/` that inherits `Api::AppController` (it requires login)
    or `Api::PublicController` (anyone can call it; `current_user` is nil when signed out)
  - render a `.json.jb` view
  - put logic in `app/services/<domain>/` and param checks in `app/validators/<domain>/`
  - admin-only endpoints go under `Api::Admin::BaseController`
- **Colours:** `frontend/src/app/theme/theme.json` holds `primary`, `secondary`
  and `base` (Tailwind palette names or full 50–950 hex scales). Use them as
  `primary-*`, `secondary-*` and `base-*` classes; never hardcode cyan, gray, etc.
  Semantic colours stay fixed: emerald for success, amber for warnings, red for errors.
- **Frontend page:**
  - `src/pages/<name>/index.tsx` is a thin wrapper around `src/app/components/pages/<Name>Page/`
  - add the link in `src/app/components/sidebar.tsx`
  - with optional login, set `MyPage.requiresAuth = true` on the page if it needs an account
  - add the API calls to `src/app/services/api.ts`
  - add the strings to `src/locales/{en,es}.json`

## License

[MIT](LICENSE)
