# Registro de servicios, puertos y redes

Este documento es la lista única de puertos y direcciones que usa OkisDL.
Antes de añadir un servicio nuevo hay que apuntarlo aquí y comprobar que no choca con otro.

**Estado:** aprobado el 2026-12-01 para la estructura inicial.

## 1. Puertos

| Servicio | Puerto dentro de Docker | Publicado en el ordenador | Para qué sirve |
|---|---|---|---|
| `web` (desarrollo, Vite) | 5173 | `127.0.0.1:8080` | Interfaz mientras se programa (recarga automática). |
| `api` | 3000 | `127.0.0.1:3000` (solo desarrollo) | Backend NestJS. Rutas bajo `/api`. |
| `db` | 5432 | `127.0.0.1:5433` (solo desarrollo) | PostgreSQL 16. |
| `proxy` (producción) | 80 | `8080` | Entrada única: sirve la web y redirige `/api` al backend. |

En **producción**, la base de datos y la API **no se publican** en el ordenador:
solo se llega a ellas a través de `proxy`.

## 2. Direcciones útiles

| Qué | Dirección |
|---|---|
| Web en desarrollo | <http://localhost:8080> |
| Documento de bienvenida | <http://localhost:8080/#/bienvenida> |
| Salud de la API (a través de la web) | <http://localhost:8080/api/health> |
| Salud de la API (directa, solo desarrollo) | <http://127.0.0.1:3000/api/health> |
| Administración del login | <http://localhost:8080/#/admin> |

## 3. Redes

- Red de Docker: la que crea Compose por defecto para el proyecto `okisdl`.
- No se reserva ninguna subred propia.
- Los contenedores se comunican por **nombre de servicio** (`db`, `api`, `web`), nunca por IP fija.

## 4. Cómo pedir un puerto nuevo

1. Comprobar que el puerto no está en esta tabla.
2. Comprobar que no está ocupado en el ordenador: `Get-NetTCPConnection -LocalPort <puerto>`.
3. Añadirlo aquí y en `.env.example` si es configurable.
4. Solo entonces usarlo en `docker-compose*.yml`.
5. No afirmar que está reservado hasta haberlo añadido a este documento.
