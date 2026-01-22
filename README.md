# 🚀 Technical Test

<div align="center">

![Angular](https://img.shields.io/badge/Angular-21.0.0-red?style=for-the-badge&logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue?style=for-the-badge&logo=typescript)
![Yarn](https://img.shields.io/badge/Yarn-1.22.22-2C8EBB?style=for-the-badge&logo=yarn)
![Vitest](https://img.shields.io/badge/Vitest-4.0.8-6E9F18?style=for-the-badge&logo=vitest)

</div>

---

## 📋 Tabla de Contenidos

- [🎯 Descripción](#-descripción)
- [🛠️ Tecnologías](#️-tecnologías)
- [🚀 Inicio Rápido](#-inicio-rápido)
- [⚙️ Configuración](#️-configuración)
- [📦 Scripts Disponibles](#-scripts-disponibles)
- [🧪 Testing](#-testing)
- [🏗️ Build](#️-build)
- [📁 Estructura del Proyecto](#-estructura-del-proyecto)

---

## 🎯 Descripción

Este proyecto es una aplicación Angular desarrollada como parte del proceso técnico de . La aplicación está construida con Angular 21 y utiliza las últimas características del framework para ofrecer una experiencia de usuario moderna y eficiente.

---

## 🌐 Demo

**🔗 DEMO:** [https://technical-test.alexvh.dev](https://technical-test.alexvh.dev)

> 💡 **Accede a la demo en vivo para ver la aplicación funcionando en tiempo real**

---

## 🛠️ Tecnologías

| Tecnología     | Versión | Propósito              |
| -------------- | ------- | ---------------------- |
| **Angular**    | 21.0.0  | Framework principal    |
| **TypeScript** | 5.9.2   | Lenguaje de desarrollo |
| **RxJS**       | 7.8.0   | Programación reactiva  |
| **DayJS**      | 1.11.19 | Manipulación de fechas |
| **Vitest**     | 4.0.8   | Framework de testing   |
| **Yarn**       | 1.22.22 | Gestor de paquetes     |

---

## 🚀 Inicio Rápido

### 📋 Prerrequisitos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (versión 18 o superior) 📦
- **Yarn** (versión 1.22.22) 🧶

```bash
# Verificar versiones
node --version
yarn --version
```

### ⚡ Instalación y Configuración

Sigue estos pasos para configurar el proyecto localmente:

#### **Paso 1: Clonar el repositorio**

```bash
git clone <repository-url>
cd technical-test
```

#### **Paso 2: Instalar dependencias**

```bash
yarn install
```

#### **Paso 3: Configurar variables de entorno**

```bash
# Copiar el archivo de template
cp .env.template .env

# Editar el archivo .env con tus configuraciones
nano .env  # o usa tu editor preferido
```

> 💡 **Tip:** Revisa el archivo `.env.template` para ver todas las variables disponibles

#### **Paso 4: Generar archivos de environment**

```bash
yarn set-envs
```

#### **Paso 5: Iniciar el servidor de desarrollo**

```bash
yarn dev
```

🎉 **¡Listo!** La aplicación estará disponible en [http://localhost:4200](http://localhost:4200)

---

## ⚙️ Configuración

### 🔧 Variables de Entorno

El proyecto utiliza un sistema de configuración basado en variables de entorno. Aquí están las principales configuraciones:

#### **Archivo `.env.template`**

```env
# API Configuration
API_URL=http://localhost:3002/bp

# Application Settings
NODE_ENV=development
APP_VERSION=1.0.0
DEBUG_MODE=true

# Add more variables as needed...
```

#### **Cómo configurar:**

1. **Copia el template:** `cp .env.template .env`
2. **Edita las variables:** Modifica `.env` según tu entorno
3. **Genera environments:** Ejecuta `yarn set-envs`
4. **¡Listo para usar!** Los archivos en `src/environments/` se generan automáticamente

### 🎛️ Ambientes Soportados

| Ambiente      | Archivo               | Descripción      |
| ------------- | --------------------- | ---------------- |
| `development` | `environment.ts`      | Desarrollo local |
| `production`  | `environment.prod.ts` | Producción       |

---

## 📦 Scripts Disponibles

| Comando         | Descripción                             | Uso                 |
| --------------- | --------------------------------------- | ------------------- |
| `yarn dev`      | Inicia el servidor de desarrollo        | Desarrollo diario   |
| `yarn build`    | Construye la aplicación para producción | Despliegue          |
| `yarn test`     | Ejecuta las pruebas unitarias           | Testing             |
| `yarn watch`    | Build en modo watch                     | Desarrollo continuo |
| `yarn set-envs` | Genera archivos de environment          | Configuración       |

### 🔥 Comandos Detallados

```bash
# Desarrollo
yarn dev                    # Servidor de desarrollo en http://localhost:4200
yarn watch                  # Build automático al detectar cambios

# Testing
yarn test                   # Ejecutar tests con Vitest
yarn test --coverage        # Tests con reporte de cobertura

# Build
yarn build                  # Build optimizado para producción
yarn build --watch         # Build en modo desarrollo con watch

# Configuración
yarn set-envs              # Regenerar archivos de environment
```

---

## 🧪 Testing

El proyecto utiliza **Vitest** como framework de testing, ofreciendo:

- ⚡ **Ejecución rápida** con hot module replacement
- 📊 **Coverage reports** detallados
- 🔧 **Compatible con TypeScript** nativo
- 🎯 **API familiar** similar a Jest

### Ejecutar Tests

```bash
# Ejecutar todos los tests
yarn test

# Tests en modo watch
yarn test --watch

# Generar reporte de cobertura
yarn test --coverage

# Ejecutar tests específicos
yarn test src/app/components/
```

---

## 🏗️ Build

### 🚀 Build de Producción

```bash
yarn build
```

El build genera archivos optimizados en la carpeta `dist/` con:

- **Minificación** de código
- **Tree shaking** para eliminar código no usado
- **Code splitting** para carga eficiente
- **Optimización de assets**

### 📁 Salida del Build

```
dist/technical-test/
├── index.html
├── main.[hash].js
├── styles.[hash].css
├── assets/
└── ...
```

---

## 📁 Estructura del Proyecto

```
technical-test/
├── 📁 src/
│   ├── 📁 app/                 # Código de la aplicación
│   ├── 📁 assets/              # Assets estáticos
│   ├── 📁 environments/        # Archivos de configuración (generados)
│   └── 📄 main.ts              # Punto de entrada
├── 📁 scripts/                 # Scripts de utilidad
│   └── 📄 set-envs.js         # Generador de environments
├── 📄 .env.template           # Template de variables de entorno
├── 📄 .env                    # Variables de entorno (no versionado)
├── 📄 package.json            # Dependencias y scripts
├── 📄 tsconfig.json           # Configuración TypeScript
├── 📄 vitest.config.ts        # Configuración Vitest
└── 📄 README.md               # Este archivo
```

---

## 🔄 Flujo de Desarrollo Típico

```mermaid
flowchart TD
    A[📥 Clonar proyecto] --> B[📦 yarn install]
    B --> C[📋 cp .env.template .env]
    C --> D[✏️ Editar .env]
    D --> E[⚙️ yarn set-envs]
    E --> F[🚀 yarn dev]
    F --> G[💻 Desarrollar]
    G --> H[🧪 yarn test]
    H --> I{¿Tests OK?}
    I -->|No| G
    I -->|Sí| J[🏗️ yarn build]
    J --> K[🚀 Deploy]
```

---

## 💡 Tips y Buenas Prácticas

### 🎯 Desarrollo Eficiente

- **Usa el modo watch** para desarrollo continuo:

  ```bash
  yarn watch  # En una terminal
  yarn dev    # En otra terminal
  ```

- **Regenera environments** cuando cambies variables:

  ```bash
  yarn set-envs && yarn dev
  ```

- **Ejecuta tests frecuentemente**:
  ```bash
  yarn test --watch
  ```

### 🔧 Troubleshooting

| Problema                     | Solución                                             |
| ---------------------------- | ---------------------------------------------------- |
| `Environment file not found` | Ejecuta `yarn set-envs`                              |
| `Module not found`           | Ejecuta `yarn install`                               |
| `Port already in use`        | Cambia el puerto en `angular.json` o mata el proceso |
| `Build fails`                | Limpia `node_modules` y reinstala                    |

---

## 🆘 Soporte

¿Necesitas ayuda? Aquí tienes algunos recursos:

- 📖 **Documentación de Angular:** [angular.io](https://angular.io)
- 🧪 **Documentación de Vitest:** [vitest.dev](https://vitest.dev)
- 📧 **Contacto:** [klebervalverde1@gmail.com](mailto:klebervalverde1@gmail.com)

---

<div align="center">

**¡Feliz coding! 🎉**

</div>
