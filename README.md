# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

 # Buscador de Libros con Detalles y Favoritos

 ## Objetivo
 Integrar una API compleja, manejar datos estructurados, combinar con almacenamiento local para favoritos y demostrar un flujo de usuario completo en una aplicación móvil híbrida.

 ## Descripción
 Esta aplicación permite buscar libros utilizando la Google Books API (o Open Library API), ver detalles de cada libro y guardar libros favoritos localmente. Incluye navegación entre pantallas, manejo de errores y estados de carga.

 ## Características
 - **Pantalla principal:** Campo de búsqueda y botón para buscar libros.
 - **Lista de resultados:** Muestra título, autor y miniatura de portada.
 - **Pantalla de detalles:** Descripción, fecha de publicación y botón "Añadir a Favoritos".
 - **Favoritos:** Lista de libros guardados localmente.
 - **Manejo de errores y estados de carga.**

 ## Requisitos
 - Node.js
 - Expo CLI
 - API Key de Google Books (si es necesario)

 ## Instalación y ejecución
 1. Clona el repositorio:
    ```sh
    git clone <URL_DEL_REPOSITORIO>
    cd apk-libro
    ```
 2. Instala dependencias:
    ```sh
    npm install
    ```
 3. Agrega tu API Key en el archivo correspondiente (si aplica).
 4. Inicia la app:
    ```sh
    npx expo start
    ```

 ## Estructura del proyecto
 - `app/`: Pantallas y navegación
 - `components/`: Componentes reutilizables
 - `service/`: Lógica de consumo de API
 - `hooks/`: Manejo de favoritos y almacenamiento local
 - `types/`: Tipos de datos

 ## Capturas de pantalla

### Mobile
Capturas de la app en Android:

<img src="assets/android/book1.png" width="250" />
<img src="assets/android/book2.png" width="250" />
<img src="assets/android/book3.png" width="250" />
<img src="assets/android/book4.png" width="250" />

### Web
_Agrega aquí la captura de pantalla de la app en web_

 ## API Key
 Si la API requiere una clave, inclúyela en el archivo de configuración indicado y documenta su uso aquí.

 ## Criterios de evaluación
 - Consumo de API compleja
 - Integración con almacenamiento local
 - Navegación entre pantallas
 - Manejo de errores y estados de carga
 - Entrega en repositorio Git con README y capturas

 ---

 > _Completa los espacios de capturas de pantalla antes de entregar._
In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
