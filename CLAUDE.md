# Webapp Scaffold

Rails API (`backend/`) + Next.js (`frontend/`) skeleton with users/login. See README.md.

## Backend
- Everything runs in Docker through `make` (`make run`, `make rspec`, `make console`, `make rails ...`).
- API under `/api`, JSON by default. Controllers inherit `Api::AppController`, which includes `Authorizable` (`X-Auth` header → `current_user`, 401 otherwise), or `Api::PublicController` for public endpoints (`current_user` may be nil). Admin controllers inherit `Api::Admin::BaseController` (403 for non-admins).
- Responses are jb views (`.json.jb`) rendered implicitly from `@ivars`.
- Services live in `app/services/<domain>/` and expose one action method (`authenticate!`, `create!`, `change!`). Param validation lives in `ActiveModel::Validations` classes in `app/validators/<domain>/`.
- Tests: RSpec + FactoryBot + shoulda-matchers. Request specs in `spec/requests/api/...`, service specs in `spec/services/...`, validator specs in `spec/validators/...`.

## Frontend
- Pages Router with static export (`output: 'export'`), so no middleware: auth gating is client-side in `src/pages/_app.tsx`.
- Login modes: `LOGIN_REQUIRED` in `constants/app` (with `config.x.verify_signups` on the backend). When false, pages are public unless they set `Page.requiresAuth = true`, and the UI must handle `user` being null.
- `baseUrl` is `src/app`, so imports are bare (`services/api`, `components/ui/Button`, `contexts/AuthContext`).
- `src/pages/<name>/index.tsx` is a thin wrapper around `src/app/components/pages/<Name>Page/index.tsx`.
- API calls go through `apiService` in `src/app/services/api.ts`. It's an axios instance that adds `X-Auth` and signs the user out on any 401. Errors reach callers as strings.
- All UI text comes from i18n keys in `src/locales/{en,es}.json`. Dark mode uses `class` (`dark:` variants).
- Tailwind + Tremor `Card`. Toasts come from `hooks/useToast`.
- Colours come from `src/app/theme/theme.json` (set by `bin/create-app`). Use `primary-*`, `secondary-*` and `base-*` classes, never palette names like `cyan-500` or `gray-200`. Emerald, amber and red are only for success, warning and error states. For raw hex (SVG, the loader), import `THEME` from `theme`.

## Placeholders
`webapp-scaffold`, `webapp_scaffold`, `WebappScaffold` and `Webapp Scaffold` are replaced by `bin/create-app`. Keep them literal in any new file that needs the app's name.
