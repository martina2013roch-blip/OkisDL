# Estándares globales de desarrollo de OkisDL

**Ámbito:** todo el proyecto OkisDL. Este documento contiene las reglas técnicas y de seguridad comunes.

Si una norma entra en conflicto con una necesidad real del proyecto, hay que detenerse y pedir una decisión. No se cambia un estándar por iniciativa propia.

## 1. Principios

Todo el proyecto debe ser:

- **Seguro:** protege cuentas, datos y operaciones.
- **Modular:** cada parte tiene una responsabilidad clara.
- **Configurable:** los valores que cambian entre entornos se configuran, no se escriben en el código.
- **Mantenible:** otra persona puede entenderlo y continuarlo.
- **Auditable:** se puede saber qué operación ocurrió y cuándo, sin registrar secretos.
- **Reproducible:** se levanta desde cero siguiendo las instrucciones.
- **Documentado:** código, instalación, uso, API y decisiones importantes.
- **Accesible y adaptable:** funciona en móvil y escritorio y se puede usar con teclado.

## 2. Stack técnico

Monorepo aprobado el 2026-12-01:

```text
apps/
  api/                 NestJS + Prisma + PostgreSQL 16
  web/                 React + Vite + TypeScript estricto + Tailwind
packages/
  types/               Tipos y validaciones compartidas; fuente única
proxy/                 Nginx (producción)
docs/
scripts/
docker-compose.yml
docker-compose.dev.yml
.env.example
AGENTS.md
README.md
```

Reglas:

- TypeScript estricto en frontend y backend.
- Prisma gestiona el esquema y las migraciones de PostgreSQL.
- No editar migraciones que ya se hayan aplicado.
- `packages/types` es la fuente compartida de tipos y validaciones; no duplicar definiciones.
- Nginx publica web y API bajo el mismo origen en producción.
- No añadir librerías, frameworks ni servicios sin permiso explícito.
- Documentar la decisión cuando se elija una versión concreta.
- Redis/colas solo si el proyecto lo necesita de verdad y se aprueba. No se añaden por defecto.

## 3. Configuración y datos

- No escribir en el código datos de entorno, contraseñas, claves, URLs privadas, puertos ni valores que deban cambiar.
- Usar variables de entorno.
- Incluir todas las variables necesarias en `.env.example`, con descripción y ejemplo no secreto.
- El archivo `.env` real no se versiona.
- Validar al arrancar que las variables obligatorias existen y tienen formato correcto.
- No usar datos de ejemplo como si fueran reales.
- Los datos de prueba deben estar aislados y claramente identificados.

Una constante técnica puede existir cuando es una regla estable del programa (por ejemplo, la lista de idiomas). La decisión debe explicarse.

## 4. Idiomas: castellano, catalán e inglés

Los tres idiomas son obligatorios desde la primera pantalla:

- `es`: castellano.
- `ca`: catalán.
- `en`: inglés.

Reglas:

- Toda cadena visible debe existir en los tres idiomas.
- No se permite dejar un idioma incompleto ni rellenarlo copiando castellano.
- Los textos se obtienen con el sistema de idiomas del proyecto (`useLang` y diccionarios).
- La preferencia se guarda en `localStorage['okisdl.lang']`.
- No escribir textos visibles directamente en los componentes.
- Fechas, números y formatos deben adaptarse al idioma cuando corresponda.
- Las pruebas deben comprobar que no faltan traducciones (el tipo `Messages` obliga a tener todas las claves).

## 5. Cuentas, contraseñas y sesiones

OkisDL es una aplicación **independiente**: tiene sus propias usuarias y su propio acceso. No depende de ningún proveedor externo de identidad.

Estado actual: la pantalla de entrada es **solo un diseño**. Todavía no existe registro ni inicio de sesión real.

Reglas obligatorias para cuando se programe el acceso real (previo diseño aprobado):

- Las contraseñas se guardan **cifradas con un algoritmo seguro y con sal** (nunca en texto plano).
- La contraseña nunca se escribe en logs ni se devuelve en una respuesta.
- La sesión usa un token firmado que viaja en la cabecera `Authorization: Bearer <token>`.
- Nunca se envía un token en la URL (`?token=`, `?jwt=`...).
- Se valida la firma, el emisor, la caducidad y el resto de controles.
- Los tokens no se guardan enteros en los logs.
- El acceso será **solo por invitación** (la web es para un grupo de amigas); el diseño de invitaciones debe aprobarse antes de programarlo.
- Los datos personales se recogen al mínimo necesario. Al tratarse de menores de edad, cualquier salida a Internet requiere revisión de una persona adulta responsable.

No inventar endpoints, algoritmos ni flujos: primero se diseña y se aprueba, después se programa.

### 5.1 Protección temporal de la administración

Mientras no existan cuentas y roles, la zona de administración del login se protege con una clave guardada en la variable de entorno `ADMIN_KEY`:

- El servidor comprueba la clave en cada operación protegida; no basta con ocultar el enlace.
- La comparación se hace en tiempo constante.
- Si la variable no existe, el servidor bloquea el acceso (no se queda abierto).
- La clave de desarrollo del repositorio no sirve para producción: hay que cambiarla.
- Esta medida es temporal y se sustituirá por permisos de administración reales.

## 6. Control de acceso RBAC

RBAC significa control de acceso basado en roles. En palabras sencillas: cada persona tiene un rol y ese rol determina qué puede hacer.

- El catálogo de permisos es único y está documentado en `ROLES_Y_PERMISOS.md`.
- Los permisos se definen por módulo y acción, por ejemplo `contenido.read` o `contenido.create`, y solo si el módulo y el permiso están aprobados.
- El backend comprueba permisos en cada operación protegida.
- Ocultar un botón no es seguridad suficiente.
- El menú muestra solo los módulos permitidos.
- No confiar en permisos enviados por el navegador.
- Registrar operaciones sensibles en auditoría sin incluir secretos.
- Aplicar mínimo privilegio.

## 7. Alcance de los datos

OkisDL **no es multiempresa**. Es una comunidad única de usuarias. Por eso no se aplica aislamiento por empresa.

Aun así:

- Cada usuaria solo puede modificar sus propios datos (perfil, listas, puntuaciones, comentarios).
- Solo se puede ver lo que otra usuaria haya decidido compartir (por ejemplo, su perfil público o su lista, según el diseño aprobado).
- El servidor comprueba siempre de quién es cada dato usando la sesión, no un identificador enviado por el navegador.
- Las pruebas deben demostrar que una usuaria no puede modificar datos de otra.

## 8. Tema visual y apariencia

### 8.1 Tokens de diseño

- No escribir colores literales en componentes o pantallas.
- Los colores proceden de `apps/web/src/styles/tokens.css`.
- Las utilidades de Tailwind se conectan a esos tokens.
- Si falta un token necesario, se propone y se añade de forma coherente en claro y oscuro.
- Excepción aprobada: los colores del login los elige la administración. Se guardan en la base de datos con validación de formato y se pasan a los componentes como variables CSS; no se escriben a mano en el código.

### 8.2 Preferencias

- **Tema:** atributo `data-theme` en `<html>` con valores `light` o `dark`. Se guarda en `localStorage['okisdl.theme']`.
- **Modo sistema:** si la persona elige «sistema», se usa la preferencia del dispositivo.
- **Fondo y colores propios del perfil:** se diseñarán en el módulo de perfil; todavía no están implementados.

### 8.3 Interfaz

- Iconos SVG en línea; no usar emojis como iconos de interfaz.
- Iconos decorativos con `aria-hidden="true"`; botones con nombre comprensible.
- Diseño responsive real para móvil, tableta y escritorio.
- El foco del teclado debe ser visible.
- Contraste suficiente, etiquetas en los campos y mensajes de error comprensibles.
- No considerar terminada una pantalla si no se puede usar con teclado.

## 9. Tiempo real y notificaciones

Todo cambio compartido que otra persona pueda estar viendo debería actualizarse sin recargar la página (comentarios, seguidores, actividad compartida...).

Estado actual: **no implementado**. Se diseñará en la Fase 6.

Reglas para cuando se implemente:

- Un canal por aplicación, SSE o WebSocket según el caso.
- El token nunca viaja en la URL.
- Para SSE: ticket de un solo uso, vida máxima 60 segundos.
- Payload mínimo (identificador, tipo y datos imprescindibles).
- Deduplicación, orden y recuperación al reconectar.
- Notificaciones persistentes cuando correspondan.
- Textos en es/ca/en.

## 10. Academia y Novedades desde el primer día

### Academia

- Cada pantalla tiene una lección en el registro de Academia.
- Cada lección existe en es, ca y en.
- Los elementos señalados usan `data-tour="<pantalla>-<elemento>"` sobre el elemento real.
- No cambiar ni quitar un ancla sin actualizar su lección.
- Explicar solo funciones que existen y que la persona puede usar.

### Novedades

Cada mejora, función visible o corrección cerrada se registra con:

- id estable;
- fecha;
- etiqueta `nuevo`, `mejora` o `correccion`;
- título;
- descripción;
- ruta afectada;
- traducciones es/ca/en.

Una tarea no se cierra si no se actualizan Academia y Novedades cuando corresponda.

## 11. Pruebas

- Pruebas de API con Jest en `apps/api`.
- Pruebas de interfaz con Playwright en `apps/web/e2e/` (pendiente de instalar navegadores).
- Smoke test de arranque: la API responde en `/api/health`.
- Datos de prueba aislados; nunca datos reales.
- No ignorar un test rojo: se arregla o se documenta como pendiente con motivo.
- Comprobar los scripts reales de cada `package.json` antes de documentarlos.

## 12. Docker e infraestructura

Toda ejecución, instalación, integración y prueba del proyecto se hace en Docker. No ejecutar la aplicación o las pruebas directamente en el ordenador.

- Mantener `docker-compose.yml` (producción) y `docker-compose.dev.yml` (desarrollo).
- Consultar `REGISTRO_SERVICIOS.md` antes de usar un puerto.
- No usar IPs fijas de contenedores: usar nombres de servicio.
- Healthcheck en API y base de datos.
- `depends_on` con `condition: service_healthy` cuando corresponda.
- `restart: unless-stopped` en producción.
- Volúmenes con nombre para datos persistentes.
- No guardar datos importantes solo en la capa efímera del contenedor.
- En producción, PostgreSQL y la API no publican puertos en el ordenador.
- En desarrollo, publicar solo en `127.0.0.1`.
- `.env.example` completo; `.env` fuera del control de versiones.
- En Windows, si la recarga automática no detecta cambios en carpetas montadas, se reinicia el servicio (`docker compose ... restart web` o `api`).

## 13. Orden del repositorio

- No dejar código suelto en la raíz.
- `docs/` para documentación.
- `scripts/` para utilidades.
- Tests en sus carpetas (`*.spec.ts`, `e2e/`).
- Migraciones solo con Prisma.
- Nunca editar una migración ya aplicada.

## 14. Versionado y entrega

Ramas del repositorio:

- `develop`: rama por defecto y de integración. Aquí se trabaja el día a día.
- `release`: versión estable cerrada. Se actualiza desde `develop` al cerrar una versión y no se edita a mano.

El repositorio no tiene rama `main`: se eliminó para no mantener dos copias del mismo contenido. El commit inicial sigue en la historia de `develop`.

Cuando GitHub muestra «Compare & pull request» es solo un aviso de que una rama tiene commits que `develop` todavía no tiene; no hay que abrir una pull request por cada aviso.

- Una sola fuente de versión por proyecto (`package.json` de la raíz).
- Mantener el registro de Novedades.
- No hacer commit, push o merge sin autorización expresa.
- No cerrar una entrega sin compilación, comprobación de tipos y pruebas aprobadas.

## 15. Lista única de terminado

- [ ] Textos completos en es, ca y en.
- [ ] Sin colores literales en componentes; tema claro y oscuro comprobados.
- [ ] Entrada y cuentas reales implementadas y probadas.
- [ ] Zona de administración protegida en el backend y clave cambiada antes de publicar.
- [ ] Permisos validados en el backend.
- [ ] Catálogo y valores por defecto de roles acordados.
- [ ] Nada de secretos en el repositorio ni en los logs.
- [ ] Datos de cada usuaria protegidos y comprobados.
- [ ] Academia y Novedades actualizadas.
- [ ] Pruebas ejecutadas; resultado mostrado.
- [ ] Docker levanta desde cero con la configuración de ejemplo.
- [ ] Puertos registrados en `REGISTRO_SERVICIOS.md`.
- [ ] Healthchecks correctos.
- [ ] Documentación actualizada.
- [ ] Commit/push/merge solo si se han autorizado.

## 16. Documentos de referencia del proyecto

- `OkisDL_Project.md`: idea original y pantallas descritas por la usuaria.
- `docs/ROADMAP.md`: fases.
- `docs/ROLES_Y_PERMISOS.md`: roles y permisos (borrador).
- `docs/REGISTRO_SERVICIOS.md`: puertos y direcciones.
- `docs/GUIA_DE_INICIO.md`: guía para empezar.
