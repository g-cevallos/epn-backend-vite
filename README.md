# EPN Backend Vite – API REST

API REST desarrollada con **Node.js y Express** para la gestión de estudiantes y cursos universitarios. El proyecto utiliza una arquitectura por capas, módulos ES (ES Modules) y almacenamiento temporal en memoria.

## 1. Tecnologías utilizadas

| Tecnología | Propósito |
|---|---|
| Node.js | Entorno de ejecución |
| JavaScript (ES Modules) | Lenguaje de programación |
| Express 5 | Framework para construir la API REST |
| Vite 7 | Herramienta de configuración y ejecución de pruebas |
| Vitest 4 | Pruebas unitarias y de integración |
| Supertest | Pruebas de endpoints HTTP |

## 2. Requisitos previos

Antes de ejecutar el proyecto, asegúrate de tener instalado:

- Node.js (versión compatible con las dependencias).
- npm.
- Git (opcional, para clonar el repositorio).

## 3. Instalación

Clona el repositorio:

```bash
git clone <URL_DEL_REPOSITORIO>
```

Ingresa al directorio:

```bash
cd epn-backend-vite
```

Instala las dependencias:

```bash
npm install
```

## 4. Estructura del proyecto

```text
epn-backend-vite/
├── src/
│   ├── repositories/
│   │   ├── estudiantes.repository.js
│   │   └── cursos.repository.js
│   ├── services/
│   │   ├── estudiantes.service.js
│   │   └── cursos.service.js
│   ├── routes/
│   │   ├── estudiantes.routes.js
│   │   └── cursos.routes.js
│   ├── app.js
│   ├── server.js
│   └── http-server.js
├── tests/
│   ├── estudiantes.unit.test.js
│   ├── estudiantes.api.test.js
│   ├── cursos.unit.test.js
│   └── cursos.api.test.js
├── coverage/
├── package.json
├── vite.config.js
└── README.md
```

### Arquitectura por capas

El proyecto separa las responsabilidades en cuatro componentes:

- **Repositories:** administran el almacenamiento y las operaciones sobre los datos.
- **Services:** implementan las reglas de negocio y las validaciones.
- **Routes:** definen los endpoints y reciben las solicitudes HTTP.
- **App:** configura Express, los middlewares y registra las rutas.

El archivo `server.js` se encarga de iniciar el servidor HTTP.

## 5. Ejecución del proyecto

Para iniciar la API:

```bash
npm run dev
```

El servidor estará disponible en:

```text
http://127.0.0.1:3000
```

Para comprobar que funciona:

```bash
curl -i http://127.0.0.1:3000/salud
```

Respuesta esperada:

```json
{
  "estado": "OK"
}
```

## 6. Endpoints disponibles

### 6.1. Gestión de estudiantes

Base URL:

```text
/api/estudiantes
```

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/estudiantes` | Listar estudiantes |
| GET | `/api/estudiantes/:id` | Consultar estudiante por ID |
| POST | `/api/estudiantes` | Registrar estudiante |
| PUT | `/api/estudiantes/:id` | Actualizar estudiante |
| DELETE | `/api/estudiantes/:id` | Eliminar estudiante |

**Ejemplo de registro:**

```json
{
  "nombre": "Ana Pérez",
  "email": "ana@ejemplo.edu",
  "carrera": "Computación"
}
```

**Reglas de validación:**

- El nombre debe tener al menos 3 caracteres y no superar los 80 caracteres.
- El correo debe tener un formato válido.
- La carrera es obligatoria.
- No se permiten correos duplicados.
- El identificador debe ser un entero positivo seguro.

### 6.2. Gestión de cursos

Base URL:

```text
/api/cursos
```

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/cursos` | Listar cursos |
| GET | `/api/cursos/:id` | Consultar curso por ID |
| POST | `/api/cursos` | Registrar curso |
| PUT | `/api/cursos/:id` | Actualizar curso |
| DELETE | `/api/cursos/:id` | Eliminar curso |

**Ejemplo de registro:**

```json
{
  "codigo": "AW001",
  "nombre": "Aplicaciones Web",
  "creditos": 3,
  "cupo": 30
}
```

**Reglas de validación:**

| Código | Regla |
|---|---|
| RC01 | El código del curso debe ser único. |
| RC02 | El nombre debe tener mínimo 5 caracteres. |
| RC03 | Los créditos deben ser enteros entre 1 y 6. |
| RC04 | El cupo debe ser entero entre 5 y 40. |
| RC05 | No se permite actualizar un curso inexistente. |
| RC06 | No se permite eliminar un curso inexistente. |

Los códigos se normalizan a mayúsculas para evitar duplicados por diferencias entre mayúsculas y minúsculas.

## 7. Códigos de respuesta HTTP

| Código | Descripción |
|---|---|
| 200 | Solicitud procesada correctamente. |
| 201 | Recurso creado correctamente. |
| 204 | Recurso eliminado correctamente, sin cuerpo de respuesta. |
| 400 | Datos inválidos o solicitud incorrecta. |
| 404 | Recurso o ruta no encontrada. |
| 409 | Conflicto por un registro duplicado. |
| 413 | Cuerpo de solicitud demasiado grande. |
| 500 | Error interno del servidor. |

Los errores de la aplicación utilizan la clase `ApiError` para asociar mensajes con sus respectivos códigos HTTP.

## 8. Pruebas

El proyecto utiliza Vitest para ejecutar pruebas y Supertest para realizar solicitudes HTTP sobre la aplicación Express.

### Ejecutar todas las pruebas

```bash
npm test
```

### Ejecutar pruebas unitarias

```bash
npx vitest run tests/estudiantes.unit.test.js
npx vitest run tests/cursos.unit.test.js
```

### Ejecutar pruebas de integración

```bash
npx vitest run tests/estudiantes.api.test.js
npx vitest run tests/cursos.api.test.js
```

### Modo de observación

```bash
npm run test:watch
```
## 9. Pruebas manuales

Las pruebas manuales permiten comprobar el funcionamiento de los endpoints de la API REST de cursos mediante solicitudes HTTP. Para realizarlas se puede utilizar Postman o la herramienta `curl` desde la terminal.

### 1. Iniciar el servidor

En una terminal, ejecutar:

```bash
npm run dev
```

El servidor debe iniciar en:

```text
http://127.0.0.1:3000
```

### 2. Registrar un curso

**Método:** POST

**Endpoint:**

```text
http://127.0.0.1:3000/api/cursos
```

**Cuerpo de la solicitud (JSON):**

```json
{
  "codigo": "AW001",
  "nombre": "Aplicaciones Web",
  "creditos": 3,
  "cupo": 30
}
```

**Resultado esperado:**

- Código HTTP: `201 Created`.
- Se registra el curso.
- La respuesta contiene el identificador y los datos del curso.

**Resultado obtenido:**

HTTP/1.1 201 Created
Location: /api/cursos/1
Content-Type: application/json; charset=utf-8
Content-Length: 76
ETag: W/"4c-Esertl802D3RElZ775+cc0amX8o"
Date: Thu, 03 Dec 2026 00:13:22 GMT
Connection: keep-alive
Keep-Alive: timeout=5

### 3. Listar los cursos

**Método:** GET

**Endpoint:**

```text
http://127.0.0.1:3000/api/cursos
```

**Resultado esperado:**

- Código HTTP: `200 OK`.
- Se devuelve un arreglo con los cursos registrados.
- Si no existen cursos, se devuelve un arreglo vacío.

**Resultado obtenido:**

HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Content-Length: 78
ETag: W/"4e-bIrItF1s6TDZRj1bd9OE5dNn53E"
Date: Thu, 03 Dec 2026 00:14:43 GMT
Connection: keep-alive
Keep-Alive: timeout=5

### 4. Consultar un curso por ID

**Método:** GET

**Endpoint:**

```text
http://127.0.0.1:3000/api/cursos/1
```

**Resultado esperado:**

- Código HTTP: `200 OK`.
- Se devuelve la información del curso solicitado.

**Prueba adicional:** Consultar un identificador inexistente.

```text
http://127.0.0.1:3000/api/cursos/999
```

**Resultado esperado:**

- Código HTTP: `404 Not Found`.
- Se informa que el curso no existe.

**Resultado obtenido:**

HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Content-Length: 76
ETag: W/"4c-Esertl802D3RElZ775+cc0amX8o"
Date: Thu, 03 Dec 2026 00:15:52 GMT
Connection: keep-alive
Keep-Alive: timeout=5

HTTP/1.1 404 Not Found
Content-Type: application/json; charset=utf-8
Content-Length: 31
ETag: W/"1f-CZCHPyIlP4xYyewmXb2paFIXFEM"
Date: Thu, 03 Dec 2026 00:16:11 GMT
Connection: keep-alive
Keep-Alive: timeout=5

### 5. Actualizar un curso

**Método:** PUT

**Endpoint:**

```text
http://127.0.0.1:3000/api/cursos/1
```

**Cuerpo de la solicitud (JSON):**

```json
{
  "codigo": "AW001",
  "nombre": "Aplicaciones Web Avanzadas",
  "creditos": 4,
  "cupo": 35
}
```

**Resultado esperado:**

- Código HTTP: `200 OK`.
- Se actualizan los datos del curso.
- La respuesta contiene la información actualizada.

**Resultado obtenido:**

HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Content-Length: 86
ETag: W/"56-8ntzT+8hwehbMymTh5eGJsLn5zc"
Date: Thu, 03 Dec 2026 00:17:03 GMT
Connection: keep-alive
Keep-Alive: timeout=5

### 6. Eliminar un curso

**Método:** DELETE

**Endpoint:**

```text
http://127.0.0.1:3000/api/cursos/1
```

**Resultado esperado:**

- Código HTTP: `204 No Content`.
- El curso se elimina correctamente.
- La respuesta no contiene un cuerpo.

**Prueba adicional:** Intentar eliminar nuevamente el mismo identificador.

**Resultado esperado:**

- Código HTTP: `404 Not Found`.
- Se informa que el curso no existe.

**Resultado obtenido:**

HTTP/1.1 204 No Content
Date: Thu, 03 Dec 2026 00:17:44 GMT
Connection: keep-alive
Keep-Alive: timeout=5

HTTP/1.1 404 Not Found
Content-Type: application/json; charset=utf-8
Content-Length: 31
ETag: W/"1f-CZCHPyIlP4xYyewmXb2paFIXFEM"
Date: Thu, 03 Dec 2026 00:18:16 GMT
Connection: keep-alive
Keep-Alive: timeout=5

### 7. Evidencias

En esta sección se incluyen capturas de pantalla de las solicitudes realizadas en Postman o desde la terminal, junto con sus respectivas respuestas HTTP.

| Prueba | Evidencia |
|---|---|
| Registrar curso | ![alt text](img/image.png) |
| Listar cursos | ![alt text](img/image-1.png) |
| Consultar curso | ![alt text](img/image-2.png) |
| Actualizar curso | ![alt text](img/image-3.png) |
| Eliminar curso | ![alt text](img/image-4.png) |

## 10. Cobertura de código

Para generar el informe de cobertura:

```bash
npm run coverage
```

El proyecto utiliza el proveedor V8 de Vitest y genera informes en formato de texto y HTML.

Para visualizar el informe en Linux:

```bash
xdg-open coverage/index.html
```

Se establece como objetivo académico una cobertura mínima del 80 % en:

- Statements.
- Branches.
- Functions.
- Lines.

La cobertura permite identificar partes del código que no han sido ejecutadas durante las pruebas, pero no garantiza por sí sola la ausencia de defectos.

## 11. Desarrollo dirigido por pruebas (TDD)

Para ampliar las validaciones del proyecto se utiliza el ciclo:

1. **RED:** escribir una prueba que inicialmente falle.
2. **GREEN:** implementar el código necesario para superar la prueba.
3. **REFACTOR:** mejorar el diseño manteniendo las pruebas aprobadas.

Este enfoque se aplicó para incorporar la longitud máxima de 80 caracteres en los nombres de estudiantes.

## 12. Consideraciones

- La información se almacena temporalmente en memoria.
- Los registros se pierden cuando se reinicia el servidor.
- Cada instancia de repositorio mantiene sus propios datos.
- Las pruebas de integración utilizan una instancia independiente de la aplicación.
- No se utiliza una base de datos externa.
- El directorio `node_modules/` no debe incluirse en el repositorio.

## 13. Autoría

Proyecto académico desarrollado para la asignatura de **Aplicaciones Web** de la Escuela Politécnica Nacional (EPN).

**Autor:** Guillermo Cevallos.