# Pizzería — pedidos y administración

Aplicación web para una pizzería: el cliente arma su pedido desde el menú, lo pasa al carrito y lo manda; el dueño administra el catálogo y ve sus pedidos en un dashboard. Todo corre con `docker compose up`.

> [PENDIENTE: confirmar si fue proyecto en equipo y cuál fue tu rol — hoy la descripción del repo acredita a otra persona]

## Qué tiene

- **Menú y carrito** con cálculo de total y generación del comprobante en PDF del lado del cliente (`jspdf` + `html2canvas`)
- **Panel de administración**: alta, edición y baja de pizzas contra la API
- **Dashboard** con el resumen de pedidos
- **Registro e inicio de sesión** de clientes
- **API en Flask** con endpoints JSON y CORS abierto para el frontend
- **Despliegue contenerizado**: un contenedor para el frontend servido por nginx, otro para la API, otro para la base de datos

## Stack

- **Frontend:** React 19, Vite 8, React Router 7, Bootstrap 5
- **Backend:** Python + Flask, `flask-cors`
- **Base de datos:** esquema inicial en `db/init.sql`
- **Infra:** Docker Compose, nginx como servidor del build y proxy

## Correr en local

```bash
docker compose up --build
```

Solo el frontend, con recarga en caliente:

```bash
npm install
npm run dev
```

Solo la API:

```bash
cd backend && pip install -r requirements.txt && python app.py
```

La conexión a la base de datos se arma en `backend/config.py`.

## Estructura

```
src/pages/    menú, carrito y dashboard
src/admin/    CRUD del catálogo
src/auth/     registro e inicio de sesión
backend/      API Flask (app.py) y conexión (config.py)
db/init.sql   esquema y datos iniciales
```
