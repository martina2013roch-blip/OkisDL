# Guía de inicio del proyecto

Esta guía explica cómo empezar a trabajar con OkisDL. Está escrita para personas que están aprendiendo.

## 1. Antes de empezar

Necesitamos:

- Visual Studio Code.
- Docker Desktop instalado y **abierto**.
- Acceso al repositorio.

No hace falta instalar Node, ni PostgreSQL, ni Nginx en el ordenador: todo se ejecuta dentro de Docker.

## 2. Primer paso: leer las normas

Antes de pedir cambios a una IA, comprueba que conoce:

- `AGENTS.md`
- `docs/ESTANDARES_GLOBALES.md`
- `docs/ROLES_Y_PERMISOS.md`
- `docs/ROADMAP.md`
- `docs/REGISTRO_SERVICIOS.md`

## 3. Arrancar la web

En una terminal de PowerShell, dentro de la carpeta del proyecto:

```powershell
docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d --build
```

Espera un poco (la primera vez tarda más porque descarga y construye todo) y abre:

<http://localhost:8080>

### Comandos útiles

| Qué quieres | Comando |
|---|---|
| Arrancar | `docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d --build` |
| Ver el estado | `docker compose -f docker-compose.yml -f docker-compose.dev.yml ps` |
| Ver los logs de la API | `docker compose -f docker-compose.yml -f docker-compose.dev.yml logs -f api` |
| Ver los logs de la web | `docker compose -f docker-compose.yml -f docker-compose.dev.yml logs -f web` |
| Parar (conservando datos) | `docker compose -f docker-compose.yml -f docker-compose.dev.yml down` |
| Borrar también los datos | `docker compose -f docker-compose.yml -f docker-compose.dev.yml down -v` |

También hay dos atajos en la carpeta `scripts/`: `start-dev.ps1` y `stop.ps1`.

## 3.1. Arrancar en modo producción

Es la misma configuración que se usará en otros equipos. Primero para el modo desarrollo y después:

```powershell
docker compose up -d --build
```

Abre <http://localhost:8080>. En este modo solo se publica ese puerto: la base de datos y la API se quedan dentro de Docker.

## 3.2. Cambiar el diseño del login

1. Abre <http://localhost:8080/#/admin>.
2. Escribe la clave de administración. En desarrollo es `okisdl_admin_dev`; se cambia en el archivo `.env` (`ADMIN_KEY`).
3. Elige los colores, sube una imagen (máximo 2 MB) y escribe el texto que va encima.
4. Pulsa «Guardar» y después «Abrir el login».

La imagen se guarda en la base de datos. Debe ser propia o tener permiso para usarla.

## 4. Probar que todo funciona

1. Abre <http://localhost:8080/api/health>. Debe responder algo como `{"status":"ok","database":"up"}`.
2. Abre <http://localhost:8080> y elige el idioma arriba a la derecha.
3. Pulsa «Entrar» para ver el panel lateral (Inicio, Perfil, Amigos y Actividad). Es una vista previa: no hay cuentas reales. El tema se elige en la cabecera o en el panel lateral.
4. Comprueba que «Ayuda y guías» se pliega y se despliega, que «Cerrar sesión» vuelve a la pantalla de entrada y que en móvil el panel se abre con el botón de menú.
5. Pulsa «Ver el wizard de bienvenida», completa las seis preguntas y comprueba que aparece la pantalla de resumen.

## 5. Ejecutar las pruebas

```powershell
docker compose -f docker-compose.yml -f docker-compose.dev.yml exec api npm test
```

## 6. Problemas frecuentes

| Problema | Qué hacer |
|---|---|
| «Cannot connect to the Docker daemon» | Abre Docker Desktop y espera a que termine de arrancar. |
| El puerto 8080 está ocupado | Comprueba con `Get-NetTCPConnection -LocalPort 8080` y para el programa que lo use, o cambia el puerto en `docs/REGISTRO_SERVICIOS.md` y en la configuración. |
| Los cambios no se ven | En Windows, la recarga automática a veces falla: `docker compose -f docker-compose.yml -f docker-compose.dev.yml restart web`. |
| Quiero empezar de cero | `docker compose -f docker-compose.yml -f docker-compose.dev.yml down -v` y vuelve a arrancar. |

## 7. Cómo pedir una tarea

Una buena petición explica:

- qué quieres conseguir;
- en qué pantalla o módulo;
- qué debería pasar;
- qué no debe cambiar.

Ejemplo:

> Quiero que en el wizard se pueda volver atrás sin perder las respuestas. Antes de programar, revisa las normas, dime qué archivos cambiarías y qué pruebas harías. No empieces hasta que te dé permiso.

## 8. Cómo revisar la propuesta de la IA

Antes de dar el OK, comprueba:

- ¿Ha explicado qué ha entendido?
- ¿Ha indicado qué archivos va a tocar?
- ¿Ha explicado las dudas?
- ¿Ha evitado añadir dependencias sin permiso?
- ¿Ha explicado cómo lo probará?

## 9. Seguridad para aprender

- No compartas contraseñas, tokens ni claves en el chat.
- No pegues archivos `.env` reales.
- No uses datos personales reales para probar.
- No aceptes que se desactive la seguridad para resolver un error.
- Si una instrucción no se entiende, pregunta antes de ejecutarla.
- Para publicar la web en Internet, cuentas reales o datos de menores, pide revisión de una persona adulta responsable con experiencia.
