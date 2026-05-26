# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Stack

- **Frontend**: React 19 + Vite 8, React Router 7, Bootstrap 5 (CSS + JS bundle imported in [main.jsx](src/main.jsx)), `jspdf` + `html2canvas` for ticket PDF export.
- **Backend**: Flask + `flask-cors` + `pyodbc` ([backend/app.py](backend/app.py)).
- **Database**: MariaDB (`olympia_db`) accessed over the **MariaDB ODBC 3.2 Driver** ([backend/config.py](backend/config.py)). Connection params (localhost:3306, user `root`, empty password) are hardcoded — there is no `.env`. Queries use `?` placeholders (ODBC), not `%s`.

## Commands

Frontend (run from repo root):
```
npm install
npm run dev       # Vite dev server (default http://localhost:5173)
npm run build
npm run lint
npm run preview
```

Backend (run from `backend/`):
```
python app.py     # Flask debug server on http://127.0.0.1:5000
```
There is no `requirements.txt`; dependencies are `flask`, `flask-cors`, `pyodbc`. The MariaDB ODBC driver must be installed on the host (Windows).

There are no automated tests.

## Architecture

### Two-tier split
- React SPA talks to Flask over `fetch("http://127.0.0.1:5000/...")`. **The backend URL is hardcoded in every component** that calls the API ([Dashboard.jsx](src/pages/Dashboard.jsx), [Carrito.jsx](src/pages/Carrito.jsx), [Admin.jsx](src/admin/Admin.jsx), [login.jsx](src/auth/login.jsx), etc.). When changing the host/port, grep for `127.0.0.1:5000` across `src/`.
- CORS is opened wide (`CORS(app)`) — fine for local dev, not production.

### Routing & "auth"
- All routes are declared in [App.jsx](src/App.jsx); `*` redirects to `/login`. **There are no route guards** — `/dashboard`, `/admin`, `/carrito` are reachable without a session.
- "Session" = `localStorage`:
  - `localStorage.user` is the email (used as the identifier in every cart/order API call).
  - `localStorage.admin === "true"` marks admin.
- Admin login is **bypassed on the frontend**: [login.jsx](src/auth/login.jsx#L17-L25) hardcodes `olympia123@gmail.com` and routes straight to `/admin` without hitting the backend. The backend has no admin concept; `/login` only validates regular users.
- Passwords are stored and compared **in plaintext** ([app.py:71](backend/app.py#L71)). Treat this as a known limitation of the current codebase; do not introduce new code that depends on this behavior.

### Pizza data — important inconsistency
[App.jsx](src/App.jsx#L14-L24) defines a `pizzas` state with 9 hardcoded pizzas and passes it as props to `Dashboard`, `Menu`, and `Admin`. **None of those components use the prop** — each component does `useState([])` + `useEffect` → `GET /pizzas` and shows DB data. The hardcoded list in `App.jsx` is dead state and should not be relied on. When adding pizza features, work against the backend, not the prop.

### Backend endpoints (all in [backend/app.py](backend/app.py))
| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/register` | Create user |
| POST | `/login` | Verify user (plaintext compare) |
| PUT  | `/cambiar-password` | Reset password by email |
| GET/POST | `/pizzas` | List / create pizza |
| PUT/DELETE | `/pizzas/<id>` | Edit / delete pizza |
| POST | `/carrito` | Add item (upserts: increments quantity if `(usuario, pizza_id)` exists) |
| GET  | `/carrito/<usuario>` | Fetch cart by user email |
| PUT  | `/carrito/sumar/<id>` | Increment quantity |
| PUT  | `/carrito/restar/<id>` | Decrement, deletes row when it hits 0 |
| POST | `/confirmar-pedido` | Move cart → `pedidos` + `pedido_detalle`, then truncate cart for user |
| GET  | `/pedidos` | All orders (admin view) |
| PUT  | `/pedidos/<id>` | Update order `estado` |
| GET  | `/pedidos/<usuario>` | Orders for one user — **collides with the route above by Flask's converter rules**: `<int:id>` matches first, so a non-numeric `usuario` falls through to this one. Keep this ordering in mind when adding routes. |

### Database schema (inferred — `db/init.sql` is empty)
Tables and column order come from the queries in `app.py`. Run them by hand against a fresh `olympia_db`:

- `usuarios(id, nombre, correo, password)` — `password` indexed at `user[3]`.
- `pizzas(id, nombre, precio, imagen)`.
- `carrito(id, usuario, pizza_id, nombre, precio, precio_unitario, cantidad, imagen)` — `precio` is line total, `precio_unitario` is per-pizza. Increment/decrement endpoints recompute `precio = cantidad * precio_unitario`.
- `pedidos(id, usuario, total, estado, fecha)`.
- `pedido_detalle(pedido_id, pizza_id, nombre, cantidad, precio, imagen)`.

[confirmar-pedido](backend/app.py#L471) uses `SELECT @@IDENTITY` to read the last insert ID. That is SQL-Server-style and works via the MariaDB ODBC driver in this setup; do not switch it to `LAST_INSERT_ID()` without testing the driver behavior. Cart aggregation does `sum(item[4])` where `item[4]` is `precio` (already the line total), so the order total is the sum of line totals — not `cantidad * precio_unitario`.

### Order workflow
Admin updates `pedidos.estado` via a `<select>` in [Admin.jsx](src/admin/Admin.jsx#L304-L330) cycling through `Confirmación` → `Preparacion` → `Listo` → `Recogido`. Users see status in the "Mis Pedidos" modal in [Dashboard.jsx](src/pages/Dashboard.jsx#L309-L373). These four strings are the contract — keep them spelled exactly as-is (including the missing accent on `Preparacion`) unless you migrate both sides.

### PDF ticket
[Carrito.jsx](src/pages/Carrito.jsx#L49-L70) renders the cart into a `ref`'d div, rasterizes it with `html2canvas`, and writes to a PDF with `jspdf`. If you restyle the cart, verify the rendered ticket still fits A4 width (208mm).

## Conventions

- Codebase is Spanish: identifiers, comments, UI strings, route paths (`/carrito`, `/pedidos`, `/confirmar-pedido`). Match this when adding code — don't translate to English mid-file.
- Files use mixed-case imports (`./auth/login`, `./auth/register`, `./auth/psw`) that resolve only because Windows filesystems are case-insensitive. On case-sensitive filesystems (CI, Linux containers) these will break. Prefer fixing the import to match the file when you touch it.
- ESLint config ([eslint.config.js](eslint.config.js)) keeps `no-unused-vars` but ignores identifiers starting with uppercase or `_`.
