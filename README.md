# 🎮 Neon Gaming Store

Aplicación móvil de comercio electrónico orientada al sector gaming, desarrollada con **React Native**, **Expo** y **TypeScript**. Permite explorar un catálogo de consolas, videojuegos, periféricos y productos digitales, filtrarlos por categorías o búsqueda de texto, gestionar favoritos y administrar un carrito de compras con cálculo automático de gastos de envío.

---

## 🛠️ Stack Tecnológico y Dependencias

El proyecto utiliza las siguientes tecnologías y versiones principales:

* **Entorno de ejecución:** Node.js (v20.19.4 o superior recomendada) y npm.
* **Framework principal:** Expo SDK 57 (`~57.0.26`).
* **Librería UI:** React (`19.2.3`) y React Native (`0.86.3`).
* **Lenguaje:** TypeScript (`~6.0.3`) en modo estricto (`strict: true`).
* **Navegación y componentes auxiliares:** `@react-navigation/native`, `@react-navigation/native-stack`, `react-native-safe-area-context`, `react-native-screens` y `expo-status-bar`.

---

## 📋 Requisitos Previos e Instalación de Herramientas

Para que cualquier usuario técnico pueda instalar, configurar y ejecutar la aplicación desde cero (sin necesidad de conocimientos previos en React Native, Expo o Android Studio), es necesario preparar los siguientes elementos en el equipo:

### 1. Node.js y npm
Necesarios para descargar las dependencias del proyecto y ejecutar el servidor de desarrollo (Metro Bundler).
1. Descarga e instala la versión **LTS** de Node.js (v20.19.4 o superior) desde [nodejs.org](https://nodejs.org/).
2. Abre una terminal y comprueba que tanto Node como `npm` están instalados correctamente:
   ```bash
   node -v
   npm -v
   ```

### 2. Git
Necesario para clonar el repositorio localmente:
1. Descarga e instala Git desde [git-scm.com](https://git-scm.com/) si no está instalado en el sistema.
2. Verifica la instalación ejecutando:
   ```bash
   git --version
   ```

### 3. Android Studio y Android SDK (Entorno Android)
Necesario para compilar y lanzar la aplicación desde la terminal tanto en un teléfono Android físico como en un emulador virtual:
1. Descarga e instala [Android Studio](https://developer.android.com/studio).
2. Durante el asistente de configuración inicial, asegúrate de seleccionar e instalar:
   * **Android SDK**
   * **Android SDK Platform**
   * **Android Virtual Device (AVD)**
3. **Configuración de variables de entorno (obligatorio para ejecutar desde terminal):**
   * Crea la variable de entorno de sistema `ANDROID_HOME` apuntando a la ruta donde se instaló el SDK:
     * **Windows:** `C:\Users\<TU_USUARIO>\AppData\Local\Android\Sdk`
     * **macOS:** `~/Library/Android/sdk`
     * **Linux:** `~/Android/Sdk`
   * Añade al `PATH` del sistema las siguientes rutas para habilitar las herramientas de línea de comandos (`adb` y emulador):
     * `%ANDROID_HOME%\platform-tools` (o `$ANDROID_HOME/platform-tools` en macOS/Linux)
     * `%ANDROID_HOME%\emulator` (o `$ANDROID_HOME/emulator` en macOS/Linux)
4. Reinicia cualquier terminal abierta tras guardar las variables de entorno y comprueba que `adb` responde:
   ```bash
   adb version
   ```

---

## 🚀 Instalación del Proyecto

Sigue estos pasos en la terminal para descargar el código e instalar todas las librerías necesarias:

1. **Clona el repositorio** en tu máquina local y accede a la carpeta raíz del proyecto (donde se encuentra `package.json`):
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd tienda-juegos
   ```
   *(Sustituye `<URL_DEL_REPOSITORIO>` por la dirección URL del repositorio Git).*

2. **Instala las dependencias del proyecto** definidas en `package.json` y `package-lock.json`:
   ```bash
   npm install
   ```
   > **Nota:** No es necesario instalar `expo-cli` de forma global; el proyecto utiliza la CLI local instalada dentro de `node_modules` mediante `npx expo`.

---

## ⚙️ Configuración de Datos y Recursos de la Aplicación

La aplicación está diseñada para funcionar de manera completamente autónoma y **no requiere archivos `.env`, claves API, servidores backend ni bases de datos externas** para su ejecución:

* **Base de datos local (catálogo):** El listado de productos se carga desde `./src/data/productos.json`. Cada registro cumple la interfaz TypeScript `Producto` (`id`, `nombre`, `descripcion`, `precio`, `seccion`, `categoria`, `plataforma`, `stock`, `imagen`).
* **Imágenes locales:** Los recursos gráficos de cada artículo están almacenados en `./assets/imgProductos/` y se importan de forma estática mediante el diccionario `imagenesLocales` en `App.tsx`. Si se añade un nuevo producto al JSON, debe registrarse su imagen en `imagenesLocales` dentro de `App.tsx` (en caso contrario, se mostrará `./assets/favicon.png` como imagen por defecto).
* **Configuración de Expo (`app.json`):** Define el nombre de la aplicación (`Neon Gaming Store`), orientación vertical (`portrait`), interfaz oscura (`dark`), iconos adaptativos y pantalla de carga (`splash-icon.png`).

---

## ▶️ Ejecución de la Aplicación

### Opción 1: Ejecutar en un Móvil Android Físico (por USB desde Terminal)
1. En el teléfono Android, abre **Ajustes > Información del teléfono** y pulsa 7 veces seguidas sobre **Número de compilación** hasta habilitar las **Opciones de desarrollador**.
2. Entra en **Ajustes > Sistema > Opciones de desarrollador** y activa **Depuración por USB**.
3. Conecta el teléfono al ordenador mediante cable USB y acepta el mensaje de autorización en la pantalla del móvil (*Permitir depuración por USB*).
4. Comprueba en la terminal que el dispositivo es detectado por ADB:
   ```bash
   adb devices
   ```
   *(Debe mostrarse el identificador del dispositivo seguido del estado `device`).*
5. Ejecuta el comando de arranque para Android desde la carpeta del proyecto:
   ```bash
   npm run android
   ```
   *(Este comando inicia el servidor Metro Bundler y abre automáticamente la aplicación en el móvil conectado).*

### Opción 2: Ejecutar en el Emulador de Android Studio
1. Abre **Android Studio** y entra en **More Actions > Virtual Device Manager** (o pulsa el icono de dispositivos en la barra superior).
2. Si no tienes un dispositivo virtual creado, pulsa **Create Device**, selecciona un modelo (por ejemplo, *Pixel 7*), elige una imagen del sistema (API 34 o superior) y finaliza el asistente.
3. Pulsa el botón **Play (▶)** junto al dispositivo virtual para iniciar el emulador.
4. Con el emulador encendido, ejecuta en la terminal del proyecto:
   ```bash
   npm run android
   ```
   *(Alternativamente, puedes ejecutar `npm start` y pulsar la tecla `a` en el menú interactivo de la terminal).*

### Otros comandos útiles
* `npm start`: Inicia únicamente el servidor de desarrollo de Expo (permite abrir la app escaneando el código QR con la app **Expo Go** si ambos dispositivos están en la misma red Wi-Fi).
* `npm run web`: Ejecuta la versión web de la aplicación en el navegador predeterminado.
* `npm run ios`: Ejecuta la aplicación en el simulador de iOS (requiere macOS y Xcode).
* `npx expo start -c`: Inicia el servidor borrando la caché de Metro Bundler (recomendado tras modificar imágenes o el archivo `productos.json`).
* `npx tsc --noEmit`: Verifica que el código TypeScript no contiene errores de compilación o tipado.

---

## 📁 Estructura del Repositorio

```text
├── App.tsx                  # Componente principal, lógica de negocio, vistas y estilos
├── index.ts                 # Punto de entrada de la aplicación
├── app.json                 # Configuración de Expo (nombre, iconos, splash, tema)
├── package.json             # Dependencias y scripts de ejecución
├── tsconfig.json            # Configuración del compilador TypeScript
├── assets/
│   ├── favicon.png          # Icono principal e imagen por defecto (fallback)
│   ├── splash-icon.png      # Imagen de pantalla de carga inicial
│   └── imgProductos/        # Imágenes locales del catálogo de productos
└── src/
    └── data/
        └── productos.json   # Catálogo local de productos en formato JSON
```

---

## 🩺 Solución de Problemas Frecuentes

* **`adb` no se reconoce como un comando interno o externo:** Verifica que `%ANDROID_HOME%\platform-tools` esté incluido en la variable de entorno `PATH` y abre una nueva ventana de terminal.
* **El dispositivo aparece como `unauthorized` al ejecutar `adb devices`:** Desbloquea la pantalla del teléfono, desconecta y vuelve a conectar el cable USB, y acepta la solicitud de huella RSA en el móvil.
* **El puerto `8081` está en uso:** Cierra cualquier terminal previa donde estuviera corriendo Metro/Expo o inicia en otro puerto con `npx expo start --port 8082`.
* **No se ven los cambios realizados en imágenes o en `productos.json`:** Detén el servidor con `Ctrl + C` y vuelve a lanzarlo limpiando la caché mediante `npx expo start -c`.
