# Pixel & Play — EFT Fullstack II

Proyecto de Examen Final Transversal de Desarrollo Fullstack II, basado en la Evaluación 2. Pixel & Play es una tienda web de productos gamer que conserva el diseño, catálogo, buscador, carrito y contacto originales e incorpora una API REST con Spring Boot y persistencia en SQLite.

## 1. Requisitos para Windows

- Node.js 22 (incluye npm).
- Java JDK 17 o 21.
- Internet para la primera descarga de npm y Maven.
- Visual Studio Code. Maven Wrapper está incluido: no hace falta instalar Maven aparte.

Clona el repositorio en una carpeta nueva y ábrelo en VS Code:

```powershell
git clone https://github.com/Nxcho777/Pixel-Play-EFT.git
cd Pixel-Play-EFT
code .
```

Los puertos 8083 y 5173 deben estar disponibles.

## 2. Instalar y comprobar el frontend

En una terminal PowerShell ubicada en la raíz (donde está package.json):

```powershell
node -v
npm -v
java -version
npm ci
npm test
npm run build
```

`npm ci` instala las dependencias fijadas en el archivo `package-lock.json`, que ya incluye Axios y React-Bootstrap. `npm test` ejecuta Jest una sola vez. El resultado esperado es 12 suites y 40 pruebas aprobadas, sin fallos. `npm run build` debe generar `dist`. `npm run test:coverage` es opcional; la cobertura de esta versión debe medirse por separado.

## 3. Iniciar el backend

En una terminal PowerShell, desde la raíz:

```powershell
cd backend
$env:PIXEL_ADMIN_USER = "admin"
$env:PIXEL_ADMIN_PASSWORD = Read-Host "Define una contraseña local de al menos 12 caracteres"
.\mvnw.cmd spring-boot:run
```

### Configuración obligatoria de credenciales antes de iniciar el backend

Como medida de seguridad, el sistema Pixel & Play no almacena contraseñas de administración directamente en el código fuente ni en el repositorio de GitHub.

Antes de iniciar Spring Boot, se deben configurar las variables de entorno correspondientes al usuario y a la contraseña del administrador.

Desde una terminal PowerShell, ubicada en la raíz del proyecto, ejecutar:

```powershell
cd backend
$env:PIXEL_ADMIN_USER = "admin"
$env:PIXEL_ADMIN_PASSWORD = Read-Host "Contraseña de administrador"
.\mvnw.cmd spring-boot:run
```
La contraseña debe contener al menos 12 caracteres y no superar los 72 bytes en UTF-8.

La configuración de la contraseña es obligatoria. Si no se establece correctamente, Spring Boot impedirá el inicio del backend. El nombre de usuario predeterminado es `admin`.

Estas credenciales deberán configurarse en la misma terminal desde la cual se inicia el servidor. Posteriormente, podrán utilizarse para acceder al panel de administración de la aplicación web.

Este mecanismo evita almacenar contraseñas fijas en el código fuente y permite que cada persona que ejecute el proyecto configure sus propias credenciales de administración.

Elige una contraseña de demostración, no una personal, máximo 72 bytes UTF-8. No compartas ni subas esa contraseña. Es obligatoria y permanece en la terminal actual. Si tienes Maven instalado, puedes usar `mvn spring-boot:run`. Espera a que aparezca `Started PixelPlayApplication`. Puerto 8083. Se creará `backend/pixelplay.db`; los ocho productos de EV2 se cargan una sola vez, conservando sus IDs, imágenes y precios originales. Mantén la terminal abierta.

## 4. Iniciar el frontend

En una segunda terminal, situada en la raíz del proyecto (si está en backend, usa `cd ..`):

```powershell
npm run dev
```

Abre http://localhost:5173 en el navegador. El catálogo es público. El enlace **Administración** lleva al login si no hay sesión. Usa `admin` y la contraseña elegida en la terminal del backend. Mantén ambas terminales abiertas.

## 5. Qué probar (en orden)

1. Catálogo: deben aparecer los ocho productos de siempre. Busca `Logitech`. Agrega un producto al carrito, cambia su cantidad y verifica el total; recarga para comprobar que sigue ahí.
2. Contacto: prueba campos vacíos y luego un mensaje ficticio válido (nombre: Persona Prueba; correo: prueba@example.com; mensaje: Consulta por un producto). El éxito debe aparecer solo tras recibir confirmación del backend. Comprueba la tabla `contact_messages` con SQLite Viewer.
3. Autenticación: entra a Administración sin sesión y verifica que aparezca el login. Intenta credenciales incorrectas una vez (se espera 401), luego las correctas. Recarga el panel y comprueba la sesión. Cierra sesión y comprueba que vuelve al login al entrar al panel. El catálogo público debe seguir disponible.
4. CRUD: inicia sesión. En Administración crea un producto llamado `Producto Prueba EFT`, categoría `Accesorios`, precio `25000`, imagen `placeholder.svg`, descripción `Producto de demostración`. Comprueba la fila, luego visita Inicio y verifica el producto. Regresa a Administración, edita su precio a `35000`, guarda y recarga. Elimina solamente el producto de prueba. Las ocho filas iniciales deben permanecer.
5. Network: F12 > Network > Fetch/XHR. En las operaciones anteriores, verifica GET 200, POST 201, PUT 200, DELETE 204. Las consultas csrf 200 son normales. En el login incorrecto se espera 401.
6. SQLite: abre `backend/pixelplay.db` con SQLite Viewer (VS Code). Tabla `products`: registra otro producto de prueba desde la web y actualiza el visor. Edítalo, comprueba el nuevo valor y elimínalo desde la web. Verifica los cambios directamente en el archivo. No edites SQLite a mano. `app_metadata` marca la carga inicial para evitar que se repueble el catálogo al reiniciar.
7. Validaciones: intenta guardar un producto vacío, de precio negativo o decimal; deben aparecer errores y no crearse un registro. Comprueba también el formulario de contacto.
8. Responsividad: F12 > Ctrl+Shift+M; prueba Inicio y Administración en un iPhone SE y una tablet. Desplaza horizontalmente la tabla si es necesario.
9. Repite `npm test` y `npm run build` después de cualquier corrección.

## 6. Arquitectura y rutas

React (catálogo, carrito, contacto, login, administración) -> Axios -> API REST Spring Boot -> Service -> Repository (Spring Data JPA / Hibernate) -> SQLite.

| Método | Ruta | Permiso |
|---|---|---|
| GET | /api/v1/products | Público |
| GET | /api/v1/products/{id} | Público |
| POST | /api/v1/products | ADMIN |
| PUT | /api/v1/products/{id} | ADMIN |
| DELETE | /api/v1/products/{id} | ADMIN |
| POST | /api/v1/contact | Público, con CSRF |
| GET | /api/v1/auth/csrf | Público |
| POST | /api/v1/auth/login | Público, con CSRF |
| GET | /api/v1/auth/session | ADMIN |
| POST | /api/v1/auth/logout | Sesión, con CSRF |

Vite usa un proxy de mismo origen. Spring Security valida la sesión en el servidor y el rol ADMIN; React restringe la navegación administrativa. BCrypt protege la contraseña en el registro de usuario en memoria. Axios solicita un token CSRF para las escrituras. El administrador se configura con variables de entorno; no existe registro de usuarios ni checkout real. La cookie de sesión está configurada para uso local (HTTP); producción exige HTTPS, configuración Secure, gestión de usuarios y medidas adicionales.

El carrito conserva su funcionamiento local original y los datos del producto al agregarlo (no constituye una orden de compra ni inventario). El catálogo y mensajes sí se almacenan en SQLite. Las imágenes se eligen del conjunto original o del nuevo placeholder, no se suben archivos. No se envían correos: el mensaje se guarda en SQLite.

## 7. Qué se modificó

- `backend/`: nuevo proyecto Maven, Spring Boot, Lombok, JPA, SQLite, API REST, DTOs y validación, servicios, repositorios, autenticación y carga inicial.
- `src/services/`: Axios, servicios de catálogo/contacto y sesión. Se sustituye el fetch al JSON estático.
- `src/context/AuthContext.jsx`, `src/components/ProtectedRoute.jsx`, `src/pages/LoginPage.jsx`: autenticación.
- `src/pages/AdminPage.jsx`, `src/utils/productValidation.js`: CRUD de productos y validación.
- `src/App.jsx`, `src/main.jsx`, `src/components/Navbar.jsx`: nuevas rutas y acceso administrativo, sin eliminar las vistas anteriores.
- `src/components/ProductCard.jsx`, `ProductList.jsx`, `ContactForm.jsx`: componentes React-Bootstrap conservando estilos.
- `src/pages/ContactPage.jsx`: contacto conectado a SQLite, con errores reales de envío.
- Pruebas originales adaptadas al nuevo servicio; pruebas de CRUD, validación, autenticación y contacto añadidas (40 casos escritos en total).
- `docs/products.ev2.json`: copia del catálogo original, solo referencia; no se usa como origen de datos en ejecución.

## 8. Trabajo colaborativo y comprobación final

El desarrollo e integración de la versión EFT se organiza mediante ramas y Pull Requests en GitHub:

| Rama | Área | Pull Request |
|---|---|---|
| `feature/backend` | Spring Boot y SQLite | [#1](https://github.com/Nxcho777/Pixel-Play-EFT/pull/1) |
| `feature/frontend` | Axios, servicios y autenticación | [#2](https://github.com/Nxcho777/Pixel-Play-EFT/pull/2) |
| `feature/interfaz` | Componentes, vistas y administración | [#3](https://github.com/Nxcho777/Pixel-Play-EFT/pull/3) |
| `feature/testing` | Pruebas automatizadas con Jest | [#4](https://github.com/Nxcho777/Pixel-Play-EFT/pull/4) |

Las cuatro solicitudes de integración fueron fusionadas. La versión integrada contiene los 40 casos de prueba. Para validar una instalación limpia, ejecutar `npm ci`, `npm test`, `npm run build` y las comprobaciones funcionales de la sección 5. No se debe considerar aprobada una prueba sin ejecutarla.

## 9. Archivos de entrega

No incluir dependencias descargadas, archivos generados (`node_modules`, `dist`, `coverage`, `target`), bases de datos de prueba, logs ni contraseñas. La base de datos se crea localmente al iniciar el backend.
