# Sena Gym - Grupo Sebastian (3293804)

Unión de las ramas `Rama_Vanessa`, `RamaJesus` y `RamaJulian` en una sola página.

## Qué hizo cada uno

| Persona | Carpeta | Sección de la página | API que usa |
| --- | --- | --- | --- |
| Julian | `frontend/src/Julian/` | Inventario de equipos con imagen, estado y ubicación | `/equipos/api/equipos/` |
| Vanessa | `frontend/src/Vanessa/` | Equipos: listar, crear, editar y eliminar | `/equipos/api/equipos/` |
| Jesus | `frontend/src/Jesus/` | Ejercicios: listar, crear, editar y eliminar | `/api/ejercicios/` |

## Estructura

```
backend/            API en Django (un solo backend para los tres)
frontend/
  src/
    App.jsx         Une las tres secciones con un menú
    union.css       Estilos del menú
    Julian/         Código de Julian
    Vanessa/        Código de Vanessa
    Jesus/          Código de Jesus
```

Los tres backends eran casi iguales. Se usa el de Julian porque incluye todo lo
de los otros dos más las imágenes de los equipos.

## Cómo ejecutarlo

Backend (en `http://127.0.0.1:8000`):

```
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Frontend, en otra terminal (en `http://localhost:5173`):

```
cd frontend
npm install
npm run dev
```
