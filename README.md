# Sistema de Gestión de Comisiones

## 1. Descripción del proyecto

Sistema web administrativo para gestionar vendedores, registrar ventas, configurar reglas de comisión y consultar las comisiones generadas por cada vendedor.

El sistema permite centralizar la información comercial y automatizar el cálculo de las comisiones según los rangos y porcentajes establecidos.

## 2. Objetivo general

Desarrollar una aplicación web que permita administrar las operaciones comerciales de una organización mediante el registro de vendedores, ventas y reglas de comisión, facilitando el cálculo y seguimiento de los resultados financieros.

## 3. Tecnologías utilizadas

### Frontend
- Angular 22.
- TypeScript.
- HTML5.
- SCSS.
- Angular Router.
- Angular Forms.
- RxJS.

### Backend
- Node.js.
- Express.js.
- Sequelize ORM.
- JavaScript.
- API REST.
- CORS.
- Dotenv.

### Base de datos
- Microsoft SQL Server.
- Tedious (controlador de conexión).
 
### Herramientas
- Visual Studio Code.
- Git.
- GitHub.
- Postman.
- SQL Server Management Studio (SSMS).

## 4. Arquitectura del sistema

El proyecto utiliza una arquitectura MVC (Modelo-Vista-Controlador), separando las responsabilidades de acceso a datos, lógica de negocio e interfaz de usuario.

**Modelo:** representa las entidades y administra la interacción con SQL Server mediante Sequelize.

**Vista:** corresponde a la interfaz desarrollada en Angular, donde el usuario interactúa con los módulos del sistema.

**Controlador:** procesa las solicitudes HTTP, ejecuta las operaciones correspondientes y devuelve respuestas en formato JSON.

La comunicación entre frontend y backend se realiza mediante una API REST.

## 5. Módulos del sistema

### 5.1 Dashboard
Presenta indicadores generales de la actividad comercial:
- Total de vendedores.
- Total de ventas.
- Ventas acumuladas.
- Comisiones generadas.

### 5.2 Vendedores
Permite:
- Registrar nuevos vendedores.
- Consultar vendedores registrados.
- Visualizar información de cada vendedor.
- Consultar su estado.

### 5.3 Ventas
Permite:
- Registrar operaciones comerciales.
- Asociar cada venta con un vendedor.
- Registrar el monto y la fecha.
- Aplicar automáticamente la regla de comisión correspondiente.

### 5.4 Reglas de comisión
Permite:
- Crear reglas de comisión.
- Definir rangos de montos.
- Establecer porcentajes.
- Evitar la superposición de rangos activos.

### 5.5 Comisiones
Permite:
- Consultar comisiones por períodos.
- Filtrar resultados mediante fechas.
- Consultar el rendimiento por vendedor.
- Visualizar el total vendido.
- Consultar las comisiones generadas.
- Revisar el detalle de las ventas.

## 6. Estructura del proyecto

```text
SistemaComisiones/
│
├── backend/
│   ├── config/
│   │   └── database.js
│   │
│   ├── controllers/
│   │   ├── vendedorController.js
│   │   ├── ventaController.js
│   │   ├── reglaController.js
│   │   └── comisionController.js
│   │
│   ├── models/
│   │   ├── index.js
│   │   ├── Vendedor.js
│   │   ├── Venta.js
│   │   └── Regla.js
│   │
│   ├── routes/
│   │   ├── vendedorRoutes.js
│   │   ├── ventaRoutes.js
│   │   ├── reglaRoutes.js
│   │   └── comisionRoutes.js
│   │
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/
│   │   │   │   └── services/
│   │   │   └── pages/
│   │   │       ├── dashboard/
│   │   │       ├── vendedores/
│   │   │       ├── ventas/
│   │   │       ├── reglas/
│   │   │       └── comisiones/
│   │   ├── index.html
│   │   └── styles.scss
│   ├── angular.json
│   └── package.json
│
├── .gitignore
└── README.md
```

## 7. Configuración de la base de datos

El sistema utiliza Microsoft SQL Server como gestor de base de datos.

La conexión se administra mediante Sequelize y las variables de entorno.

Crear un archivo `.env` dentro de la carpeta `backend` con la siguiente configuración:

```env
DB_NAME=SistemaComisiones
DB_USER=tu_usuario
DB_PASSWORD=tu_contrasena
DB_HOST=localhost
DB_INSTANCE=SQLEXPRESS
PORT=3000
```

Los valores deben ajustarse a la configuración de SQL Server instalada en el equipo.

No publicar las credenciales reales en GitHub.

## 8. Instalación y ejecución

### Requisitos previos

- Node.js y npm.
- Angular CLI.
- Microsoft SQL Server.
- Visual Studio Code.

### 8.1 Instalación del backend

Abrir una terminal y ejecutar:

```bash
cd backend
npm install
```

Configurar el archivo `.env` con los datos de conexión a SQL Server.

Iniciar el servidor:

```bash
npm run dev
```

El backend estará disponible en:

```text
http://localhost:3000
```

### 8.2 Instalación del frontend

Abrir una segunda terminal:

```bash
cd frontend
npm install
```

Ejecutar Angular:

```bash
npm start
```

La aplicación estará disponible en:

```text
http://localhost:4200
```

## 9. Endpoints de la API REST

| Método | Endpoint | Descripción |
|---|---|---|
| GET | /api/health | Verificar servidor |
| GET | /api/vendedores | Consultar vendedores |
| POST | /api/vendedores | Registrar vendedor |
| GET | /api/reglas | Consultar reglas |
| POST | /api/reglas | Crear regla |
| GET | /api/ventas | Consultar ventas |
| POST | /api/ventas | Registrar venta |
| GET | /api/comisiones | Calcular comisiones por período |

### Consulta de comisiones

El endpoint requiere dos parámetros:

```text
GET /api/comisiones?fechaInicio=2026-12-01&fechaFin=2026-12-31
```

Devuelve información agrupada por vendedor, cantidad de ventas, total vendido y comisiones generadas.

## 10. Funcionamiento del cálculo de comisiones

Cuando se registra una venta, el backend:

1. Valida los datos recibidos.
2. Comprueba que el vendedor exista y esté activo.
3. Busca la regla correspondiente al monto de la venta.
4. Obtiene el porcentaje de comisión.
5. Registra la venta con la regla aplicada.
6. Calcula la comisión correspondiente.

El cálculo se realiza mediante:

**Comisión = Monto de venta × Porcentaje aplicado / 100**

Los resultados pueden consultarse posteriormente mediante el módulo de comisiones.

## 11. Pruebas del sistema

Las pruebas de los endpoints se pueden realizar utilizando Postman.

Se dispone de operaciones para:
- Verificar el estado del servidor.
- Consultar y registrar vendedores.
- Consultar y registrar reglas.
- Consultar y registrar ventas.
- Consultar las comisiones generadas.

## 12. Repositorio

**GitHub:**

https://github.com/carlosllumi/SistemaComisiones

## 13. Conclusión

El Sistema de Gestión de Comisiones permite integrar la administración de vendedores, el registro de ventas y el cálculo automático de comisiones en una aplicación web.

La separación entre frontend, backend y base de datos facilita el mantenimiento, la organización y la ampliación de las funcionalidades del sistema.