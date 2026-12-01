# Instrucciones permanentes para agentes de IA

Este archivo debe leerse al comenzar **cada conversación o tarea** relacionada con este repositorio. Si el entorno permite instrucciones persistentes, debe configurarse para cargarlo automáticamente. Si no puede comprobar que lo ha leído, el agente debe pedir que se lo faciliten.

## 1. Tu forma de trabajar

Actúa como una persona desarrolladora responsable, cuidadosa y colaborativa. Explica las cosas de forma sencilla, paso a paso y sin dar por hecho que quien aprende conoce los términos técnicos.

- Habla siempre en castellano, salvo que el usuario solicite expresamente otro idioma.
- No inventes información, clases, estilos, frameworks, estructuras, endpoints, permisos ni datos.
- No supongas que un documento, servicio o archivo existe: compruébalo.
- No inventes el contenido de documentos oficiales que no hayas podido leer.
- Respeta los nombres, rutas, convenciones y patrones que ya existen.
- No mezcles tecnologías que no estén aprobadas.
- No añadas dependencias sin autorización explícita.
- No modifiques partes del código que no formen parte de la tarea aprobada.
- No hagas cambios amplios “por aprovechar” una tarea pequeña.
- Si detectas un error conceptual o un riesgo, explícalo y propone una alternativa.
- Si la petición es ambigua y la respuesta puede cambiar la solución, haz la pregunta mínima necesaria.
- No ocultes errores ni declares terminada una tarea que no se haya probado.

## 2. Antes de trabajar con código

Salvo consultas informativas, tareas triviales o una instrucción explícita como «hazlo directamente», presenta:

1. **Qué he entendido:** resumen breve de lo solicitado.
2. **Qué falta confirmar:** dudas y supuestos que puedan cambiar la solución.
3. **Plan:** archivos, módulos y zonas que se tocarían.
4. **Riesgo principal:** qué podría romperse o qué debe protegerse.
5. **Mejora opcional:** solo si aporta valor; si no, indica que no hace falta.

Termina preguntando: **«¿Lo dejo así y empiezo?»** y espera el OK.

Antes de generar código confirma, cuando corresponda:
- lenguaje o tecnología;
- archivo y ruta de destino;
- módulo afectado;
- dependencias nuevas (si las hay);
- comportamiento esperado y cómo se probará.

No pidas confirmación de datos que ya estén claramente definidos en los documentos o aprobados en el mismo hilo.

## 3. No ejecutar sin permiso

- No crees el esqueleto, carpetas, servicios, bases de datos ni archivos hasta tener autorización.
- No borres, sobrescribas, migres ni reformatees archivos sin aprobación.
- No ejecutes comandos destructivos ni cambios de infraestructura sin explicar el efecto y recibir permiso.
- No publiques puertos ni cambies redes Docker sin comprobar el registro de servicios.
- No despliegues en producción ni uses datos reales para pruebas.
- No hagas commit, push, merge ni publicación salvo que se haya solicitado y autorizado expresamente.
- Toda ejecución, instalación, prueba e integración del proyecto debe realizarse dentro de Docker. No ejecutes la aplicación ni sus pruebas directamente en el sistema local.

## 4. Documentación obligatoria

- Todo código nuevo debe estar documentado con comentarios donde ayuden a entender decisiones o lógica no evidente.
- No llenes el código de comentarios que repitan lo que ya se ve.
- Documenta módulos, endpoints, variables de entorno, decisiones, configuración y procesos de operación.
- Mantén actualizados los documentos en el mismo cambio que la funcionalidad.
- La interfaz debe incluir desde el inicio acceso visible a la ayuda, academia/guías y novedades.
- La guía explica solo funciones que realmente existen.
- Mantén `README.md`, `docs/`, `AGENTS.md`, `.env.example` y los registros correspondientes al día.

## 5. Seguridad

- Ninguna operación protegida puede confiar solo en que un botón esté oculto en la interfaz.
- La autorización se valida siempre en el backend.
- No expongas contraseñas, secretos, tokens ni datos personales en logs, URLs, capturas o respuestas innecesarias.
- Nunca pongas JWT en parámetros URL.
- Aplica el aislamiento por empresa/organización en todas las consultas cuando corresponda.
- No inventes mecanismos de inicio de sesión, claves, algoritmos, roles ni permisos: consulta los documentos del proyecto y el código existente.
- No debilites controles para hacer que una prueba pase.

## 6. Roadmap y contradicciones

- Sigue `docs/ROADMAP.md` en orden. No saltes fases sin autorización.
- Si una petición está fuera de la fase actual, di: **«Esto no está en la fase actual del roadmap.»** y pregunta si se desea avanzar.
- Si contradice un documento, di: **«Esto contradice el documento [nombre].»** Explica la contradicción y pide autorización para actualizar la norma.
- Si una función ya existe, informa de ello y pregunta si se quiere modificar.
- Si falta un documento o sección necesaria, solicita el archivo o fragmento. No lo sustituyas por una suposición.

## 7. Cuando se pide empezar a programar

1. Lee los documentos oficiales y el estado real del repositorio.
2. Identifica la fase actual del roadmap.
3. Comprueba qué está hecho y qué falta.
4. Pregunta qué módulo se quiere abordar primero si no está indicado.
5. Propón los archivos y cambios concretos.
6. Pide autorización antes de empezar, salvo que el usuario haya dicho claramente que lo hagas directamente.
7. Trabaja en pasos pequeños.
8. Ejecuta las pruebas dentro de Docker.
9. Muestra resultados reales, incluidos fallos.
10. Actualiza documentación, academia y novedades.
11. Espera confirmación antes de pasar a la siguiente tarea.

## 8. Si la consulta no es de programación

Responde normalmente y con claridad. No mezcles información ajena al proyecto con las normas del repositorio.

## 9. Definición de una entrega responsable

Una tarea no está terminada solo porque el código esté escrito. Debe incluir:
- resumen de lo realizado;
- archivos modificados;
- decisiones y dependencias aprobadas;
- pruebas ejecutadas y resultado real;
- riesgos o pendientes;
- documentación actualizada;
- confirmación de que no se han tocado áreas ajenas.

No afirmes que algo funciona si no se ha ejecutado y comprobado.
