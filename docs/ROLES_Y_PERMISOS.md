# Roles y permisos

**Estado: borrador. No aplicar hasta que se apruebe la matriz.**

## 1. Para qué sirve

Este documento define qué puede consultar o hacer cada tipo de usuaria dentro de OkisDL.

Un rol es un conjunto de permisos. Un permiso representa una acción concreta. Por ejemplo, `contenido.read` permite consultar el contenido; `contenido.create`, añadirlo.

OkisDL tiene **sus propias cuentas**, gestionadas por la propia aplicación. No hay proveedor externo de identidad.

## 2. Reglas obligatorias

1. Los permisos se definen por módulo y acción.
2. El backend comprueba los permisos en cada operación protegida.
3. El frontend solo usa los permisos para mostrar u ocultar opciones; no sustituye la seguridad del backend.
4. Se aplica el principio de mínimo privilegio.
5. Los permisos tienen una única fuente de verdad.
6. No se conceden permisos por defecto sin aprobación.
7. Las acciones sensibles quedan auditadas, sin registrar contraseñas ni tokens.
8. Cada usuaria solo puede modificar sus propios datos.

## 3. Convención de nombres

```text
<modulo>.<accion>
```

Acciones habituales, si el módulo las necesita:

- `read`: consultar.
- `create`: crear.
- `update`: modificar.
- `delete`: borrar.
- `manage`: administrar configuración, solo si se justifica.

## 4. Roles propuestos

| Rol propuesto | Descripción sencilla |
|---|---|
| Usuaria | Usa la web: guarda contenido, lo puntúa, comenta y se relaciona con sus amigas. |
| Administradora | Puede invitar a personas y gestionar la configuración básica de la aplicación. |

Los roles reales deben aprobarse antes de crear la primera pantalla protegida.

## 5. Plantilla de catálogo por módulo

Completar solo después de aprobar los módulos reales:

| Módulo | Permiso | Qué permite | ¿Necesario? |
|---|---|---|---|
| `contenido` | `contenido.read` | Ver el contenido guardado | Pendiente |
| `contenido` | `contenido.create` | Guardar contenido | Pendiente |
| `contenido` | `contenido.update` | Editar puntuaciones y notas propias | Pendiente |
| `contenido` | `contenido.delete` | Quitar contenido de la lista propia | Pendiente |
| `carpetas` | `carpetas.manage` | Crear y ordenar carpetas propias | Pendiente |
| `amistades` | `amistades.read` | Ver amigas y seguidoras | Pendiente |
| `amistades` | `amistades.follow` | Seguir o dejar de seguir | Pendiente |
| `comentarios` | `comentarios.create` | Escribir comentarios | Pendiente |
| `actividad` | `actividad.read` | Ver la propia actividad | Pendiente |
| `administracion` | `administracion.manage` | Invitar personas y configurar la app | Pendiente |

## 6. Matriz de aprobación

No completar por intuición. Presentar una propuesta con los módulos reales y pedir aprobación.

| Módulo | Administradora | Usuaria |
|---|---|---|
| `contenido` | Pendiente | Pendiente |
| `carpetas` | Pendiente | Pendiente |
| `amistades` | Pendiente | Pendiente |
| `comentarios` | Pendiente | Pendiente |
| `actividad` | Pendiente | Pendiente |
| `administracion` | Pendiente | Pendiente |

Valores permitidos: `Sí`, `No` o `Condicionado` (explicar la condición).

## 7. Preguntas pendientes

- ¿Quién puede invitar a nuevas personas?
- ¿El perfil es visible para todo el mundo o solo para amigas?
- ¿Se pueden ver las listas de otras personas sin seguirlas?
- ¿Los comentarios son públicos dentro de la app o solo para amigas?
- ¿Hay acciones que requieran aprobación de una administradora?

## 8. Reglas de aprobación

Antes de implementar la primera pantalla protegida:

1. presentar el catálogo de permisos por módulo;
2. presentar los valores propuestos por rol;
3. explicar con ejemplos qué podrá hacer cada rol;
4. señalar los permisos sensibles;
5. pedir aprobación explícita;
6. registrar la decisión y su fecha.

Sin aprobación, la matriz sigue siendo un borrador y no se implementa.
