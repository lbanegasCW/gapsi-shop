# Gapsi Shop — Backend & Frontend

Aplicación full-stack desarrollada para la gestión de proveedores.  
Incluye alta, baja, listado paginado y scroll infinito.  
Proyecto dividido en dos módulos: **backend (Spring Boot)** y **frontend (React 17)**.

---

## Tecnologías utilizadas

### Backend
- Java 17+
- Spring Boot
- Spring MVC
- JDBC Template
- Base de datos H2
- Patrón DAO
- Patrón Builder

### Frontend
- React 17 (Create React App)
- Bootstrap 5 (CDN)
- FontAwesome 6 (CDN)
- Material UI

---

## Arquitectura General

```
api/
  controller/
  service/
  dao/
  builder/
  model/
  config/
```

```
client/
  pages/
  components/
  routes/
  services/
  layout/
```

---

## Requisitos

- Java 17+
- Maven 3.8+
- Node 16 o 18
- npm 8+
- H2

---

## Ejecución del backend

Tenés dos formas de levantar el backend: desde IntelliJ o desde la consola.

### 1. Abrir el proyecto con IntelliJ IDEA

1. Abrí **IntelliJ IDEA**.
2. Andá a **File > Open...**.
3. Seleccioná la carpeta `api/` del proyecto.
4. IntelliJ va a detectar automáticamente el proyecto **Maven** y va a descargar las dependencias.
5. Una vez indexado, buscá la clase principal (por ejemplo `Application` o similar) y ejecutala con el botón **Run**.

La aplicación va a quedar corriendo en `http://localhost:8080`.

---

### 2. Ejecutar mediante consola (Maven)

Asegurate de tener instalado:

- **Java** (JDK 17 o la versión que use el proyecto).
- **Maven** configurado en el `PATH`.

Luego, desde una terminal:

```bash
# Desde la raíz del repositorio
cd api
```

# Limpiar el proyecto y levantar el servidor Spring Boot
```
mvn clean spring-boot:run
```

Una vez levantado, el backend queda disponible en:
```
http://localhost:8080
```

---

# Rutas Backend

## Información general

### GET /api/info/bienvenida
Retorna mensaje de bienvenida.

### GET /api/info/version
Retorna la versión de la aplicación.

---

## Proveedores

### POST /graphql
Consulta con paginación para scroll infinito.

### Query
```graphql
{
  "query": 
    "query Lista($page: Int, $size: Int) {
      proveedores(page: $page, size: $size) {
        totalElements
        content {
          id
          nombre
          razonSocial
          direccion
        }
      }
  }",
  "variables": {
    "page": 0,
    "size": 10
  }
}
```

---

### POST /api/proveedores

Ejemplo:

```json
{
  "nombre": "Juan Perez",
  "razonSocial": "Tech Solutions",
  "direccion": "Córdoba"
}
```

---

### DELETE /api/proveedores/{id}
Elimina proveedor por id.

---

## Ejecución del frontend

El frontend está dentro de la carpeta `client/` y se puede levantar con cualquier gestor de paquetes (npm, yarn o pnpm). A continuación se muestra el flujo con **npm**.

### 1. Abrir el proyecto con tu editor

Podés usar **VS Code**, IntelliJ, WebStorm o cualquier editor de tu preferencia:

1. Abrí tu editor.
2. Seleccioná la carpeta `client/`.
3. Esperá a que se instalen o se indexen las dependencias (según tu editor).

---

### 2. Ejecutar desde la consola

Asegurate de tener instalado:

- **Node.js** (versión recomendada según tu proyecto, idealmente >= 18).
- **npm**.

Desde la raíz del repositorio:

```bash
cd client
```

# Instalar dependencias
```
npm install
```

# Levantar la aplicación
```
npm start
```

---

# Flujo de la aplicación

### LoginPage
- Carga bienvenida y versión desde backend.
- Navega a listado de proveedores.

### AppLayout
- Navbar + Footer.
- Footer muestra versión dinámica.

### ProveedoresPage
- Botón “Nuevo Proveedor”.
- Card de gestión.
- Tabla con scroll infinito.
- Alta y baja de proveedores.
- Validación de duplicados desde backend.

---

# Licencia
Proyecto educativo / uso libre.

