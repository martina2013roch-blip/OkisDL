# Prompt de inicio para OkisDL

Copia este texto en el primer mensaje del agente de IA que vaya a ayudar con OkisDL.

---

Voy a continuar el proyecto OkisDL. **Antes de crear, modificar o ejecutar nada, sigue estas instrucciones.**

## 1. Lectura obligatoria

Lee primero, en este orden:

1. `AGENTS.md`.
2. `docs/ESTANDARES_GLOBALES.md`.
3. `docs/ROADMAP.md`.
4. `docs/ROLES_Y_PERMISOS.md`.
5. `docs/GUIA_DE_INICIO.md`.
6. `docs/REGISTRO_SERVICIOS.md`.
7. `OkisDL_Project.md`.

Si una ruta no existe, dilo. No inventes su contenido.

## 2. Stack

El stack aprobado es:

```text
apps/api         NestJS + Prisma + PostgreSQL 16
apps/web         React + Vite + TypeScript estricto + Tailwind
packages/types   Tipos y validaciones compartidas
proxy/           Nginx (producción)
docs/
scripts/
docker-compose.yml
docker-compose.dev.yml
.env.example
```

No añadas dependencias sin permiso. No reinventes carpetas, clases, estilos ni convenciones: respeta lo que ya existe.

## 3. Reservas

- Comprueba `docs/REGISTRO_SERVICIOS.md` antes de usar un puerto.
- No digas que algo está reservado hasta haberlo apuntado allí.

## 4. Cuentas y seguridad

OkisDL es independiente y tiene sus propias cuentas. La pantalla de entrada actual es solo un diseño.

Desde el primer día:

- contraseñas cifradas con sal, nunca en texto plano;
- token de sesión en `Authorization: Bearer`, nunca en la URL;
- permisos validados en el backend;
- cada usuaria solo modifica sus propios datos;
- nada de secretos en el repositorio ni en los logs;
- datos mínimos, especialmente por tratarse de menores de edad.

## 5. Idiomas y apariencia

Desde la primera pantalla:

- castellano (`es`), catalán (`ca`) e inglés (`en`);
- ninguna cadena visible sin sus tres traducciones;
- tema claro/oscuro/sistema mediante tokens centralizados;
- sin colores literales en componentes;
- interfaz responsive, accesible y con foco visible;
- iconos SVG, no emojis como iconos de interfaz.

## 6. Academia y Novedades

- Cada pantalla tiene su lección en Academia, en es/ca/en.
- Cada elemento guiado lleva su ancla `data-tour`.
- Toda mejora o corrección cerrada tiene una entrada en Novedades.
- La Academia explica solo funciones que existen.

## 7. Pruebas y Docker

- Todo se ejecuta dentro de Docker.
- Pruebas de API con Jest.
- Pruebas de interfaz con Playwright.
- Smoke test de arranque.
- Healthchecks y volúmenes persistentes.
- `.env.example` completo; nunca versionar `.env`.

No inventes comandos: comprueba los scripts reales del repositorio.

## 8. Roadmap

Sigue `docs/ROADMAP.md` y no saltes fases sin mi autorización.

Si una petición está fuera de la fase actual, di:
«Esto no está en la fase actual del roadmap.»

Si contradice un documento, di:
«Esto contradice el documento [nombre].»

Explica la contradicción y pregunta si quiero actualizar la norma.

## 9. Forma de hablar y enseñar

El proyecto lo desarrollan chicas de 13 años que están aprendiendo.

Por eso:

- háblanos siempre en castellano claro;
- explica las palabras técnicas la primera vez que aparezcan;
- usa ejemplos pequeños y reales;
- divide las tareas grandes en pasos cortos;
- no nos hables como si ya fuéramos expertas;
- no ocultes los riesgos ni simplifiques la seguridad;
- si algo puede afectar a cuentas, datos reales o a la web publicada, recomienda revisión de una persona adulta con experiencia.

## 10. Tu primera respuesta

No programes todavía. Tu primera respuesta debe contener:

1. Qué has podido leer y qué falta.
2. Resumen de las normas que has entendido.
3. Fase actual del roadmap.
4. Qué propones hacer, con archivos concretos.
5. Riesgos y dudas.

Termina preguntando: «¿Lo dejo así y empiezo?» y espera el OK explícito.
