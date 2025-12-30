# Gestión de Inventario Minorista

Un sistema profesional de gestión de inventarios y ventas diseñado para negocios minoristas, construido con Node.js, Express y MySQL.

## 🚀 Características Principales

- **Gestión de Inventario (CRUD)**: Control total sobre productos, incluyendo descripción, costos, precios y stock.
- **Sistema de Ventas**: Procesamiento de ventas con carrito y actualización automática de stock.
- **Historial de Movimientos**: Registro detallado de compras, ventas y ajustes de inventario, con filtrado avanzado por fecha, tipo y producto.
- **Gestión de Personal**: Administración segura de usuarios con diferentes niveles de acceso.
- **Seguridad Robusta**:
  - Autenticación segura mediante sesiones.
  - Hasheo de contraseñas con **Bcrypt**.
  - Protección de datos sensibles mediante variables de entorno (`.env`).
- **Integridad de Datos**: Implementación de **Transacciones SQL** en el proceso de ventas para garantizar que las operaciones sean atómicas y consistentes.

## 🏗️ Arquitectura del Proyecto

El proyecto sigue una estructura **MVC (Modelo-Vista-Controlador)** para facilitar el mantenimiento y la escalabilidad:

- **src/controllers**: Contiene la lógica de negocio para cada módulo (Auth, Usuarios, Productos, Ventas, Historial).
- **src/routes**: Define las rutas modulares del servidor.
- **src/views**: Plantillas dinámicas utilizando el motor de renderizado **EJS**.
- **src/middlewares**: Filtros de autenticación para proteger rutas sensibles.

## 🛠️ Instalación y Configuración

1. **Clonar el repositorio**:

   ```bash
   git clone https://github.com/MiguelLope/Gestion-De-Invetario-Minorista.git
   cd Gestion-De-Invetario-Minorista
   ```

2. **Instalar dependencias**:

   ```bash
   npm install
   ```

3. **Configurar Variables de Entorno**:
   Crea un archivo `.env` en la raíz del proyecto con el siguiente formato:

   ```env
   DB_HOST=tu_host
   DB_USER=tu_usuario
   DB_PASSWORD=tu_password
   DB_NAME=tu_base_de_datos
   DB_PORT=tu_puerto
   SESSION_SECRET=tu_secreto_para_sesiones
   ```

4. **Iniciar el servidor**:
   ```bash
   npm start
   ```

## 🔐 Seguridad Importante

Este proyecto está configurado para no exponer información sensible. El archivo `.env` está excluido del control de versiones mediante `.gitignore`. Asegúrate de generar tus propias credenciales y secretos antes de desplegar en producción.

---

_Desarrollado con enfoque en seguridad y limpieza de código._
