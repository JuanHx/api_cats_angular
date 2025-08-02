# 🐱 Cats API Angular

Una aplicación web moderna desarrollada en Angular 19 que permite explorar y gestionar información sobre razas de gatos, con sistema de autenticación completo.

## 🚀 Características

### 🔐 **Autenticación**
- ✅ Login con email y contraseña
- ✅ Registro de nuevos usuarios
- ✅ Token JWT para autenticación
- ✅ Guard de rutas protegidas
- ✅ Interceptor HTTP automático

### 🐈 **Gestión de Razas de Gatos**
- ✅ Lista completa de razas de gatos
- ✅ Búsqueda en tiempo real con filtros
- ✅ Sugerencias automáticas de búsqueda
- ✅ Modal detallada con carrusel de imágenes
- ✅ Información completa de cada raza
- ✅ Link directo a Wikipedia

### 👤 **Perfil de Usuario**
- ✅ Información personal del usuario
- ✅ Estadísticas de uso
- ✅ Preferencias de configuración
- ✅ Información técnica del token JWT
- ✅ Gestión de sesión

### 🎨 **Interfaz de Usuario**
- ✅ Diseño moderno con Bootstrap 5
- ✅ Componentes responsivos
- ✅ Animaciones suaves
- ✅ Iconos Bootstrap
- ✅ Navegación intuitiva

## 🛠️ Tecnologías Utilizadas

- **Frontend**: Angular 19
- **UI Framework**: Bootstrap 5
- **Iconos**: Bootstrap Icons
- **Autenticación**: JWT Tokens
- **API**: The Cat API
- **Arquitectura**: Standalone Components

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── core/
│   │   ├── guards/
│   │   │   └── auth.guard.ts
│   │   ├── interceptors/
│   │   │   └── auth.interceptor.ts
│   │   ├── interface/
│   │   │   ├── loginRequest.ts
│   │   │   ├── loginResponse.ts
│   │   │   ├── registerRequest.ts
│   │   │   └── registerResponse.ts
│   │   └── services/
│   │       ├── auth.service.ts
│   │       └── breeds.service.ts
│   ├── features/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── cats/
│   │   │   ├── detail-breeds/
│   │   │   └── cats.component.ts
│   │   ├── dashboard/
│   │   └── profile/
│   └── shared/
│       └── components/
│           └── navbar/
└── assets/
    └── sin-imagen.svg
```

## 🐳 Docker

### **Construcción y Ejecución con Docker**

#### **Opción 1: Script Automatizado**
```bash
# Dar permisos de ejecución al script
chmod +x docker-build.sh

# Construir y ejecutar la aplicación
./docker-build.sh --start

# Solo construir la imagen
./docker-build.sh --build

# Solo ejecutar el contenedor
./docker-build.sh --run

# Detener el contenedor
./docker-build.sh --stop

# Ver logs
./docker-build.sh --logs

# Ver estado
./docker-build.sh --status

# Limpiar contenedores e imágenes
./docker-build.sh --cleanup
```

#### **Opción 2: Docker Compose**
```bash
# Construir y ejecutar con docker-compose
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener servicios
docker-compose down

# Reconstruir y ejecutar
docker-compose up -d --build
```

#### **Opción 3: Comandos Docker Directos**
```bash
# Construir la imagen
docker build -t cats-api-angular .

# Ejecutar el contenedor
docker run -d -p 3000:80 --name cats-app cats-api-angular

# Ver logs
docker logs -f cats-app

# Detener contenedor
docker stop cats-app

# Eliminar contenedor
docker rm cats-app
```

### **Configuración de Docker**

#### **Dockerfile**
- **Multi-stage build** para optimizar el tamaño de la imagen
- **Node.js 18 Alpine** para la construcción
- **Nginx Alpine** para producción
- **Configuración optimizada** para Angular SPA

#### **Nginx Configuration**
- **SPA routing** con fallback a index.html
- **Compresión gzip** para mejor rendimiento
- **Headers de seguridad** configurados
- **Proxy para APIs** externas
- **Cache optimizado** para archivos estáticos

#### **Variables de Entorno**
```bash
NODE_ENV=production
PORT=8080
```

### **Puertos y URLs**
- **Aplicación**: http://localhost:3000
- **API Local**: Proxy a http://localhost:8080/api
- **The Cat API**: Proxy a https://api.thecatapi.com/v1

### **Comandos Útiles del Script**

| Comando | Descripción |
|---------|-------------|
| `--start` | Construir y ejecutar (completo) |
| `--build` | Solo construir la imagen |
| `--run` | Solo ejecutar contenedor |
| `--stop` | Detener contenedor |
| `--logs` | Ver logs en tiempo real |
| `--status` | Ver estado de contenedores |
| `--cleanup` | Limpiar todo |
| `--help` | Mostrar ayuda |

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js (versión 18 o superior)
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone <url-del-repositorio>
cd cats_api_angular
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Ejecutar en modo desarrollo**
```bash
npm start
```

4. **Abrir en el navegador**
```
http://localhost:4200
```

## 📋 Funcionalidades Principales

### 🔐 **Sistema de Autenticación**

#### Login
- Formulario reactivo con validaciones
- Manejo de errores de autenticación
- Redirección automática al dashboard

#### Registro
- Formulario de registro completo
- Validación de contraseñas
- Redirección al login tras registro exitoso

### 🐈 **Exploración de Razas**

#### Lista de Razas
- Carga dinámica desde The Cat API
- Diseño de tarjetas responsivo
- Información básica de cada raza

#### Búsqueda Avanzada
- Filtrado en tiempo real
- Búsqueda por nombre, origen y descripción
- Sugerencias automáticas
- Contador de resultados

#### Detalles de Raza
- Modal con información completa
- Carrusel de imágenes con navegación
- Información técnica de la raza
- Link directo a Wikipedia

### 👤 **Perfil de Usuario**

#### Información Personal
- Datos del usuario logueado
- Estadísticas de uso
- Estado de la cuenta

#### Configuración
- Preferencias de tema
- Configuración de idioma
- Estado de notificaciones

#### Información Técnica
- Detalles del token JWT
- Fechas de emisión y expiración
- Información del issuer

## 🔧 Configuración de APIs

### The Cat API
La aplicación utiliza The Cat API para obtener información de razas de gatos:

```typescript
// Configuración en breeds.service.ts
private readonly API_URL = 'https://api.thecatapi.com/v1';
```

### API de Autenticación
Para la autenticación, se utiliza una API local:

```typescript
// Configuración en auth.service.ts
private readonly API_URL = 'http://localhost:8080/api';
```

## 🛡️ Seguridad

### Guards de Ruta
- `AuthGuard`: Protege rutas que requieren autenticación
- Redirección automática al login si no hay token

### Interceptor HTTP
- `AuthInterceptor`: Agrega automáticamente el token Bearer
- Manejo de errores de autenticación

### Almacenamiento Seguro
- Tokens almacenados en localStorage
- Limpieza automática al cerrar sesión

## 🎨 Componentes Principales

### Auth Components
- `LoginComponent`: Formulario de inicio de sesión
- `RegisterComponent`: Formulario de registro

### Feature Components
- `DashboardComponent`: Página principal tras login
- `CatsComponent`: Lista y búsqueda de razas
- `DetailBreedsComponent`: Modal con detalles de raza
- `ProfileComponent`: Perfil del usuario

### Shared Components
- `NavBarComponent`: Barra de navegación reutilizable

## 📱 Responsive Design

La aplicación está completamente optimizada para:
- **Desktop**: Layout completo con todas las funcionalidades
- **Tablet**: Adaptación de columnas y espaciado
- **Mobile**: Navegación optimizada y elementos táctiles

## 🚀 Scripts Disponibles

```bash
# Desarrollo
npm start

# Build de producción
npm run build

# Tests
npm test

# Linting
npm run lint
```

## 🔄 Flujo de la Aplicación

1. **Acceso inicial** → Redirección a `/login`
2. **Login exitoso** → Redirección a `/dashboard`
3. **Navegación** → Acceso a `/cats` y `/profile`
4. **Exploración** → Búsqueda y detalles de razas
5. **Perfil** → Gestión de información personal
6. **Logout** → Limpieza de sesión y redirección

## 🐛 Solución de Problemas

### Error de CORS
Si encuentras errores de CORS con la API local:
```bash
# Configurar proxy en angular.json o usar CORS en el backend
```

### Error de Token
Si el token expira:
- Redirección automática al login
- Limpieza de localStorage

### Error de Imágenes
Si las imágenes no cargan:
- Fallback automático a imagen local
- Verificación de conexión a internet

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 👥 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Soporte

Para soporte técnico o preguntas sobre el proyecto:
- Crear un issue en el repositorio
- Contactar al equipo de desarrollo

---

**Desarrollado con ❤️ usando Angular 19 y Bootstrap 5**
