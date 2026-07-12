# Sistema de Gestión de Libros con Autenticación

## Descripción del Proyecto

**Librería UBP** es una aplicación web fullstack para gestionar una colección personal de libros. Permite a los usuarios registrarse, iniciar sesión y realizar operaciones CRUD (crear, leer, actualizar, eliminar) sobre sus libros, con paginación y control de autoría.

### Stack Tecnológico

| Capa | Tecnología |
|------|-----------|
| Frontend | React 19, TypeScript, Vite, Material UI |
| Backend | Python 3.14, FastAPI, SQLModel |
| Base de datos | PostgreSQL 16 |
| Paquetes | Bun (frontend), uv (backend) |

---

## Prerrequisitos

### Para ejecutar con Docker Compose (recomendado)
- [Docker](https://docs.docker.com/get-docker/) (v20.10+)
- [Docker Compose](https://docs.docker.com/compose/install/) (v2.0+)

### Para ejecutar en local
- [Bun](https://bun.sh/) (v1.0+)
- [Python 3.14+](https://www.python.org/downloads/)
- [uv](https://docs.astral.sh/uv/) (gestor de paquetes de Python)
- [PostgreSQL 16](https://www.postgresql.org/download/) corriendo localmente

---

## Clonar el Repositorio

### Con Git (línea de comandos)

```bash
git clone https://github.com/qazerk/libreria-UBP.git
cd libreria-UBP
```

### Desde la web de GitHub

1. Ir a https://github.com/qazerk/libreria-UBP
2. Hacer clic en el botón verde **<> Code**
3. Seleccionar **Local** > **HTTPS**
4. Copiar la URL: `https://github.com/qazerk/libreria-UBP.git`
5. Hacer clic en el ícono de copiar
6. En tu terminal, ejecutar:

```bash
git clone <URL_copiada>
cd libreria-UBP
```

También puedes descargar el ZIP desde el botón **<> Code** > **Download ZIP** y descomprimirlo.

> **Nota para usuarios de Windows:** Se recomienda utilizar PowerShell, Git Bash o WSL (Windows Subsystem for Linux) para ejecutar los comandos.

---

## Ejecutar con Docker Compose

El método más rápido para levantar todo el proyecto (base de datos, backend y frontend).

### Iniciar todos los servicios

```bash
docker compose up --build -d
```

### Detener todos los servicios

```bash
docker compose down
```

### Ver logs de los servicios

```bash
docker compose logs -f
```

Una vez levantado, los servicios estarán disponibles en:

| Servicio | URL |
|----------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:8000 |
| Documentación API (Swagger) | http://localhost:8000/docs |
| pgAdmin | http://localhost:5050 |

**Credenciales de pgAdmin:**
- Email: `admin@admin.com`
- Contraseña: `admin`

---

## Ejecutar en local

### 1. Base de datos

Asegurate de que PostgreSQL esté corriendo y crear la base de datos `libreria`:

```sql
CREATE DATABASE libreria;
```

Las credenciales por defecto son:
- Usuario: `postgres`
- Contraseña: `postgres`
- Puerto: `5432`

### 2. Backend

```bash
cd backend

# Instalar dependencias
uv sync

# Iniciar el servidor (con auto-reload)
uv run uvicorn app.main:app --reload --port 8000
```

El backend estará disponible en http://localhost:8000. La documentación interactiva de la API en http://localhost:8000/docs.

### 3. Frontend

En otra terminal:

```bash
cd frontend

# Instalar dependencias
bun install

# Iniciar el servidor de desarrollo
bun run dev
```

El frontend estará disponible en http://localhost:5173.

---

## Variables de Entorno

### Backend (`backend/.env`)

| Variable | Descripción | Valor por defecto |
|----------|-------------|-------------------|
| `SECRET_KEY` | Clave secreta para firmar JWT | `la_clave_secreta_es_patata` |
| `ALGORITHM` | Algoritmo de encriptación JWT | `HS256` |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Tiempo de expiración del token (minutos) | `30` |
| `DATABASE_URL` | URL de conexión a PostgreSQL | `postgresql+psycopg://postgres:postgres@db:5432/libreria` |

> **Nota:** Al ejecutar en local, cambiá `db` por `localhost` en `DATABASE_URL`:
> ```
> DATABASE_URL = "postgresql+psycopg://postgres:postgres@localhost:5432/libreria"
> ```

### Frontend (`frontend/.env.local`)

| Variable | Descripción | Valor por defecto |
|----------|-------------|-------------------|
| `VITE_API_URL` | URL base del backend | `http://localhost:8000` |

---

# CONSIGNAS

## Desarrollo del frontend utilizando react
### Objetivo:

Desarrollar una aplicación web utilizando React.js que incluya funcionalidades de autenticación, gestión de libros y comunicación con una base de datos a través del backend utilizando Axios. Se espera que los participantes utilicen Context API para gestionar el estado de autenticación, implementen un sistema de enrutamiento y realicen llamadas al backend para obtener y manipular datos.

### Requisitos Funcionales

1. **Página de Inicio:**

Crear una página principal con una barra de navegación que contenga un botón "Login"

2. **Autenticación:**

Al presionar el botón "Login", mostrar un formulario que solicite el nombre de usuario (email) y contraseña.
Validar que el campo de correo electrónico sea un formato de email válido.
Validar las credenciales del usuario en la base de datos.
En caso de credenciales incorrectas, mostrar un mensaje de error.
En caso de credenciales correctas, cambiar la barra de navegación mostrando dos nuevos botones: "Mis Libros" y "Desconectar".

3. **Listado de Libros:**

Al presionar el botón "Mis Libros", mostrar una tabla paginada con las columnas "Nombre", "Descripción" y "Acciones".
Listar los libros desde la base de datos, mostrando solo 10 libros por página.
Implementar paginación para navegar entre las distintas páginas de libros.

4. **Agregar Libro:**

Encima de la tabla de libros, incluir un botón "Agregar Libro".
Al presionar el botón, abrir un modal que solicite el nombre y la descripción del libro.
Incluir un botón "Agregar" en el modal para añadir el nuevo libro a la base de datos.

5. **Acciones en la Tabla de Libros:**

En la columna "Acciones" de la tabla, agregar dos botones: "Editar" y "Eliminar".
Al presionar el botón "Editar", abrir un modal que muestre los datos actuales del libro permitiendo al usuario realizar cambios y guardarlos en la base de datos.
Al presionar el botón "Eliminar", mostrar un modal de confirmación antes de eliminar el libro de la base de datos.

### Requisitos Técnicos:

Utilizar Context API para gestionar el estado de autenticación en la aplicación.
Emplear Axios para realizar llamadas al backend y obtener/guardar datos en la base de datos.
Implementar enrutamiento para mostrar los diferentes componentes de la aplicación según la autenticación del usuario.

## Desarrollo del Backend con FastAPI y PostgreSQL
### Objetivo:

El objetivo de esta tarea es implementar un backend utilizando FastAPI y PostgreSQL para gestionar la información de usuarios y libros, estableciendo una relación de uno a muchos entre ellos. Además, se busca garantizar la seguridad almacenando contraseñas de manera segura y proporcionar APIs para realizar operaciones CRUD (Crear, Leer, Actualizar y Eliminar) tanto en usuarios como en libros.

### Requisitos:

1. **Base de Datos:**

Crear dos tablas en PostgreSQL: Usuarios y Libros, con una relación de uno a muchos (un usuario puede tener varios libros).
La tabla Usuario debe contener al menos los siguientes campos: nombre, email (utilizado como login) y contraseña (almacenada de forma segura mediante hashing).
La tabla Libros debe contener al menos los siguientes campos: nombre, descripción y propietario.

2. **Modelos de FastAPI:**

Crear modelos en FastAPI que reflejen la estructura de las tablas de la base de datos.
Incluir las validaciones necesarias en los modelos para garantizar la integridad de los datos.

3. **Operaciones CRUD:**

Implementar APIs para realizar operaciones CRUD en ambas entidades (Usuarios y Libros).
Las operaciones CRUD deben incluir la creación, lectura, actualización y eliminación de registros.

4. **Funcionalidad de Login:**

Implementar una función de login que permita autenticar a los usuarios.
La contraseña debe ser verificada mediante el hash almacenado en la base de datos.

5. **Filtrado de Libros por Usuario Logueado:**

Implementar una API que devuelva los libros filtrados, mostrando únicamente los libros asociados al usuario que ha iniciado sesión.

## Recursos Adicionales:

Utilizar SQLAlchemy para interactuar con la base de datos.
Asegurarse de que la contraseña del usuario se almacene de forma segura utilizando técnicas de hashing.
Utilizar Pydantic para la validación de datos.
Documentar adecuadamente las APIs utilizando las capacidades de documentación automática de FastAPI.

## Entrega:

La entrega debe incluir el código fuente del frontend y backend junto con cualquier archivo de configuración necesario. Además, proporcionar instrucciones claras para configurar y ejecutar la aplicación de manera local.
Video de no más de 10 minutos donde se haga una descripción de lo desarrollado, detallando los criterios y decisiones de diseño realizadas. En el video, al momento de realizar las explicaciones, mostrar código.