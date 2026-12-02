# OkisDL

OkisDL es una web privada para guardar y puntuar las películas, series, documentales y libros que quieres ver o leer, y compartirlos con tus amigas.

**Estado:** estructura inicial (Fase 3 del roadmap). Todavía **no hay cuentas reales**: la pantalla de entrada es un diseño de vista previa.

## Qué incluye este primer paso

| Parte | Qué hace |
|---|---|
| `apps/web` | Interfaz React + Vite + TypeScript + Tailwind. Entrada (vista previa), panel lateral de vista previa (Inicio, Perfil, Amigos y Actividad), wizard de bienvenida, inicio de prueba, Ayuda, Academia y Novedades en castellano, catalán e inglés. |
| `#/admin` | Zona de administración del login: colores, imagen y texto. |
| `apps/api` | Backend NestJS + Prisma. Comprobación de salud y guardado de borradores del wizard. |
| `packages/types` | Tipos y validaciones compartidas entre web y API (una sola fuente de verdad). |
| `proxy/` | Nginx para producción: web y API en el mismo origen. |
| `docker-compose.yml` | Configuración tipo producción. |
| `docker-compose.dev.yml` | Configuración de desarrollo con recarga automática. |

## Cómo arrancarlo

Necesitas **Docker Desktop** abierto (y nada más: no hace falta instalar Node en el ordenador).

```powershell
docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d --build
```

Después abre <http://localhost:8080>.

Para parar:

```powershell
docker compose -f docker-compose.yml -f docker-compose.dev.yml down
```

Los datos de la base de datos se guardan en un volumen y **no se pierden** al parar. Solo se borran con `down -v` (elimina todo; úsalo con cuidado).

Para probar la misma configuración que se usará en otros equipos:

```powershell
docker compose up -d --build
```

En ese modo solo se publica el puerto 8080: la base de datos y la API se quedan dentro de Docker.

## Zona de administración del login

En <http://localhost:8080/#/admin> se pueden cambiar los colores, la imagen y el texto de la pantalla de entrada.

- La clave se configura con `ADMIN_KEY` en el archivo `.env`. En desarrollo vale `okisdl_admin_dev`.
- **Cámbiala antes de publicar** y no la subas al repositorio.
- La imagen se guarda en la base de datos (máximo 2 MB; PNG, JPG o WebP).
- Esta protección es temporal: cuando existan cuentas y roles, se sustituirá por permisos reales.

## Panel lateral (vista previa)

Al pulsar «Entrar» en la pantalla de entrada se abre una **vista previa** con un panel lateral que reúne:

- **Inicio**: la pantalla de inicio de prueba.
- **Perfil**, **Amigos** y **Actividad**: páginas de muestra que avisan de que el módulo todavía no está disponible.
- **Ajustes**: idioma y tema.
- **Ayuda y guías**: Ayuda, Academia y Novedades. La sección puede plegarse para dejar el panel más corto.
- **Cerrar sesión**: vuelve a la pantalla de entrada.

En escritorio el panel queda fijo a la izquierda y el contenido aprovecha todo el ancho disponible; en móvil se abre con el botón de menú. **No hay cuentas ni sesiones reales**: al recargar no se guarda ningún acceso.

## Documentos

- `AGENTS.md`: normas permanentes de trabajo.
- `docs/ROADMAP.md`: fases del proyecto y estado actual.
- `docs/ESTANDARES_GLOBALES.md`: reglas técnicas y de seguridad.
- `docs/ROLES_Y_PERMISOS.md`: propuesta de roles (borrador, sin aplicar).
- `docs/GUIA_DE_INICIO.md`: guía paso a paso para empezar.
- `docs/REGISTRO_SERVICIOS.md`: puertos, redes y URLs usados.
- `docs/PROMPT_NUEVO_PROYECTO.md`: mensaje de inicio para una IA.
- `OkisDL_Project.md`: idea original del proyecto.

## Reglas importantes

- Todo se ejecuta dentro de Docker.
- No se publica nada sin autorización.
- No se guardan secretos en el repositorio (el archivo `.env` no se versiona).
