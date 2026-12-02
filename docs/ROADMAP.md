# Roadmap del proyecto

El proyecto avanza por fases. No se salta una fase sin autorización explícita.

## Fase 0 — Entender y preparar

- [x] Leer todos los documentos del proyecto.
- [x] Leer `AGENTS.md` y los estándares globales.
- [x] Confirmar el propósito y las usuarias de la aplicación (ver `OkisDL_Project.md`).
- [x] Identificar los módulos iniciales (entrada, wizard, contenido, carpetas, amistades, actividad).
- [x] Registrar dudas, riesgos y contradicciones.

## Fase 1 — Propuesta técnica y reservas

- [x] Proponer el stack y justificarlo (aprobado el 2026-12-01).
- [x] Proponer la estructura del monorepo (aprobada).
- [x] Identificar dependencias (aprobadas en la propuesta).
- [x] Cuentas propias de OkisDL (no hay proveedor externo de identidad). La pantalla de entrada se hará primero solo como diseño.
- [x] Reservar puertos en `REGISTRO_SERVICIOS.md`.
- [x] Definir idiomas es/ca/en.
- [x] Definir tokens de tema y preferencias visuales.
- [ ] Definir necesidades de tiempo real.

## Fase 2 — Diseño funcional y seguridad

- [ ] Definir las pantallas y recorridos de usuario.
- [ ] Aprobar módulos y responsabilidades.
- [ ] Aprobar el catálogo de permisos y los valores por defecto.
- [ ] Diseñar el sistema de cuentas, contraseñas e invitaciones.
- [ ] Definir eventos, canales y notificaciones.
- [ ] Definir criterios de aceptación y pruebas.
- [ ] Aprobar el diseño antes de programar.

## Fase 3 — Esqueleto e infraestructura Docker

- [x] Crear el monorepo con la estructura aprobada.
- [x] Crear `docker-compose.yml` y `docker-compose.dev.yml`.
- [x] Configurar Nginx para producción.
- [x] Configurar la API con NestJS.
- [x] Configurar la web con React + Vite + TypeScript + Tailwind.
- [x] Configurar PostgreSQL 16 y Prisma.
- [x] Crear `packages/types`.
- [x] Crear `.env.example`.
- [x] Añadir healthchecks y volúmenes.
- [x] Comprobar el arranque desde cero dentro de Docker.
- [x] Documentar cómo arrancar y detener el proyecto.

## Fase 4 — Fundamentos de aplicación

- [x] Sistema de idiomas es/ca/en.
- [x] Tokens visuales y tema claro/oscuro/sistema.
- [x] Diseño del login con colores, imagen y texto configurables desde la administración.
- [x] Botón de cerrar sesión en la barra superior.
- [x] Diseño responsive y accesibilidad básica.
- [x] Ayuda, Academia y Novedades visibles desde el inicio.
- [x] Panel lateral de navegación (vista previa, sin cuentas reales).
- [ ] Pantalla de entrada real y sistema de cuentas.
- [ ] Validación de sesión y permisos en el backend.
- [ ] Auditoría de operaciones sensibles.
- [ ] Pruebas automatizadas de interfaz (Playwright).

## Fase 5 — Módulos funcionales

Para cada módulo:
1. acordar alcance y permisos;
2. diseñar datos y API;
3. implementar backend;
4. implementar interfaz;
5. añadir traducciones;
6. añadir pruebas;
7. actualizar Academia y Novedades;
8. revisar seguridad;
9. mostrar resultados;
10. esperar autorización para el siguiente módulo.

Módulos previstos: contenido, carpetas, amistades, comentarios, actividad, recomendaciones.

## Fase 6 — Tiempo real y notificaciones

- [ ] Elegir SSE o WebSocket según el caso.
- [ ] Autenticación segura, sin tokens en la URL.
- [ ] Filtrado por permisos.
- [ ] Eventos mínimos y recuperación al reconectar.
- [ ] Pruebas con dos clientes.

## Fase 7 — Validación completa

- [ ] Pruebas de API.
- [ ] Playwright en escritorio y móvil.
- [ ] Pruebas de permisos.
- [ ] Pruebas de idiomas.
- [ ] Pruebas de accesibilidad y temas.
- [ ] Arranque limpio con Docker.
- [ ] Revisión de secretos y configuración.

## Fase 8 — Entrega

- [ ] Documentación completa.
- [ ] Guía de inicio y operación.
- [ ] Academia y Novedades actualizadas.
- [ ] Informe real de pruebas.
- [ ] Versión actualizada.
- [ ] Commit, push y merge solo con autorización.

## Estado actual

- Fase: **3 — Esqueleto e infraestructura Docker**.
- Módulo inicial: **entrada + wizard de bienvenida** (entrada solo como diseño).
- Panel lateral: **vista previa** en Inicio, Perfil, Amigos y Actividad. Perfil, Amigos y Actividad son páginas de muestra, sin datos ni permisos reales.
- Administración: **colores, imagen y texto del login**, protegida con clave temporal (`ADMIN_KEY`).
- Puertos: **8080 (web), 3000 (API), 5433 (base de datos)**.
- Roles y permisos: **borrador, pendiente de aprobación**.
- Stack: **aprobado** (NestJS + Prisma + PostgreSQL 16 / React + Vite + TypeScript + Tailwind).

El agente debe actualizar este apartado cuando el usuario apruebe un cambio de fase.
