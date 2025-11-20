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

backend/
├── controller/
├── service/
├── dao/
├── builder/
├── model/
└── config/

frontend/
├── pages/
├── components/
├── routes/
├── services/
└── layout/

---

## Requisitos

- Java 17+
- Maven 3.8+
- Node 16 o 18
- npm 8+
- H2

---

# Backend

## Ejecutar backend

Abrir projecto con IntelliJ o bien ejecutar mediante: 

mvn clean spring-boot:run

Disponible en:
http://localhost:8080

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

Query:

query Lista($page: Int, $size: Int) {
proveedores(page: $page, size: $size) {
totalElements
content {
id
nombre
razonSocial
direccion
}
}
}

Variables:
{ "page": 0, "size": 10 }

---

### POST /api/proveedores

Ejemplo:

{
"nombre": "Juan Perez",
"razonSocial": "Tech Solutions",
"direccion": "Córdoba"
}

---

### DELETE /api/proveedores/{id}
Elimina proveedor por id.

---

# Frontend

## Instalación

npm install

---

## Ejecutar frontend

npm start

Disponible:
http://localhost:3000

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

