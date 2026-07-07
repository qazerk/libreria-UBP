# Sistema de Gestión de Libros con Autenticación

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