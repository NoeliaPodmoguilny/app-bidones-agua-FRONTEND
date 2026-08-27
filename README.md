# 💧 APP MOBILE: Gestión de Pedidos de Agua Envasada

Aplicación móvil desarrollada para optimizar la gestión y administración de pedidos de agua envasada.

La plataforma permite centralizar el proceso de solicitud, seguimiento y administración de pedidos, ofreciendo diferentes funcionalidades según el rol del usuario dentro del sistema.

---

## 📋 Descripción del proyecto

La aplicación está diseñada para facilitar la gestión de pedidos de bidones de agua mediante una interfaz móvil moderna e intuitiva.

El sistema cuenta con diferentes niveles de acceso y funcionalidades específicas para cada tipo de usuario, permitiendo una administración organizada de la información y de las operaciones realizadas dentro de la plataforma.

Entre sus principales características se incluyen la gestión de pedidos, el manejo de roles, la generación de reportes administrativos y el envío de notificaciones push.

---

## ✨ Funcionalidades principales

* Gestión de pedidos de agua envasada.
* Sistema de autenticación y manejo de usuarios.
* Control de acceso basado en roles.
* Visualización de funcionalidades según el tipo de usuario.
* Panel de administración.
* Generación y consulta de reportes administrativos.
* Notificaciones push para informar eventos y actualizaciones relevantes.
* Navegación mediante pestañas y rutas organizadas.
* Persistencia local de información.
* Adaptación a diferentes tamaños de pantalla.
* Soporte para dispositivos Android, iOS y Web.

---

## 🛠️ Tecnologías utilizadas

### Desarrollo móvil

* React Native
* Expo
* Expo Router
* React 19
* TypeScript

### Navegación

* Expo Router
* React Navigation
* Bottom Tabs Navigation

### Notificaciones

* Expo Notifications
* Expo Device
* Expo Constants

### Persistencia y conectividad

* Async Storage
* NetInfo

### Diseño e interfaz

* NativeWind
* Tailwind CSS
* Expo Vector Icons
* React Native Reanimated
* React Native Gesture Handler
* Safe Area Context

### Herramientas de desarrollo

* ESLint
* Expo Lint
* Babel
* Prettier
* TypeScript

---

## 🏗️ Arquitectura de la aplicación

La aplicación utiliza una arquitectura basada en componentes y navegación mediante rutas utilizando **Expo Router**.

La organización del proyecto busca mantener separadas las responsabilidades principales, facilitando la escalabilidad y el mantenimiento de la aplicación.

La estructura general contempla:

```text id="5wzx7b"
├── app/
│   ├── rutas y pantallas de la aplicación
│
├── components/
│   ├── componentes reutilizables
│
├── services/
│   ├── comunicación con servicios externos
│
├── hooks/
│   ├── hooks personalizados
│
├── constants/
│   ├── constantes de la aplicación
│
└── assets/
    ├── imágenes, fuentes y recursos
```

---

## 👥 Roles de usuario

El sistema implementa un modelo de acceso basado en roles.

Cada usuario puede acceder a diferentes funcionalidades según los permisos asignados.

### CLiente

Puede realizar pedidos de agua.

### Repartidor

Puede ver la lista de pedidos de sus clientes, dar de alta nuevos clientes.

### Administrador

Cuenta con funcionalidades adicionales para la administración general del sistema, incluyendo:

* Gestión de información administrativa.
* Acceso a reportes.
* Supervisión de pedidos.
* Consulta de información relevante para la toma de decisiones.
* Dar de alta a los repartidores de su negocio.

---

## 🔔 Notificaciones Push

La aplicación integra **Expo Notifications** para permitir el envío y recepción de notificaciones push.

Esta funcionalidad permite mantener a los usuarios informados sobre eventos relevantes relacionados con el sistema, como actualizaciones o cambios en el estado de los pedidos.

---

## 🚀 Ejecución del proyecto

### Requisitos previos

Es necesario contar con:

* Node.js
* npm
* Expo
* Android Studio o un dispositivo físico compatible

### Instalación

Clonar el repositorio:

```bash id="lq8wy1"
git clone https://github.com/NoeliaPodmoguilny/app-bidones-agua-FRONTEND.git
```

Acceder al directorio del proyecto:

```bash id="ph3l6x"
cd front_agua
```

Instalar las dependencias:

```bash id="3x74mo"
npm install
```

---

## ▶️ Ejecutar la aplicación

Iniciar el servidor de desarrollo:

```bash id="9o8kq2"
npm start
```

---

## 🔍 Calidad de código

El proyecto utiliza herramientas de análisis estático para mantener una base de código consistente.

Para ejecutar el análisis:

```bash id="s2fk8e"
npm run lint
```

---

## 📱 Compatibilidad

La aplicación está desarrollada utilizando Expo y React Native, permitiendo su ejecución en:

* Android
* iOS
* Web

---

## 📦 Tecnologías principales

| Tecnología         | Uso                                      |
| ------------------ | ---------------------------------------- |
| React Native       | Desarrollo de la aplicación móvil        |
| Expo               | Plataforma y herramientas de desarrollo  |
| Expo Router        | Sistema de navegación basado en archivos |
| TypeScript         | Tipado estático                          |
| NativeWind         | Estilización de componentes              |
| Tailwind CSS       | Sistema de utilidades para estilos       |
| Async Storage      | Persistencia local                       |
| Expo Notifications | Notificaciones push                      |
| NetInfo            | Gestión del estado de conectividad       |
| React Navigation   | Navegación dentro de la aplicación       |

---

## 🚧 Estado del proyecto

**En desarrollo.**

Las funcionalidades y la estructura de la aplicación pueden continuar evolucionando a medida que avanza el proyecto.

---

## 👩‍💻 Autor

Desarrollado por **Noelia Podmoguilny**.

---

