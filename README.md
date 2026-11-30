# Gimnasio Titanes — Práctica 25

## Preguntas del Ejercicio 1: El catálogo

### 1. ¿En qué se diferencia una app de React Native de una página web dentro de una app?
Una página web incrustada dentro de una app (mediante un `WebView` o frameworks híbridos tradicionales) renderiza HTML, CSS y el DOM dentro de un motor de navegador embebido, lo cual consume más memoria y limita el rendimiento en animaciones y gestos. En cambio, **React Native** traduce sus componentes (`View`, `Text`, `Image`, `Pressable`) a **vistas nativas reales** del sistema operativo (`android.view.View`, `TextView`, `ImageView` en Android), logrando un rendimiento, fluidez y acceso directo a las APIs del dispositivo equivalentes a los de una aplicación nativa.

### 2. ¿Qué archivos de React se reusaron sin cambios y por qué se pudo?
Se reutilizaron los archivos que contienen **lógica pura y manejo de datos** sin depender de elementos visuales:
* Servicios de conexión con la API (`fetch` hacia `gimnasio-backend`).
* Tipos e interfaces de TypeScript.
* *Custom hooks* de estado y peticiones (como `useClases`).

Esto fue posible porque React Native comparte el mismo motor de JavaScript/TypeScript y el mismo núcleo de React (`useState`, `useEffect`, ciclos de vida y promesas) que React para web. Únicamente cambia la capa de interfaz gráfica (sustituyendo etiquetas HTML del DOM por componentes nativos de React Native).

### 3. ¿Por qué en el celular no sirve `http://localhost:3000`?
Porque `localhost` (`127.0.0.1`) siempre hace referencia al **propio dispositivo** donde se ejecuta la aplicación. Si el teléfono intenta consultar `http://localhost:3000`, buscará el servidor dentro del mismo celular y fallará la conexión. Para comunicarse con el backend que corre en la computadora, ambos dispositivos deben estar en la misma red Wi-Fi y la app debe apuntar a la **IP local de la computadora** (por ejemplo, `http://192.168.x.x:3000`).

---

## Preguntas del Ejercicio 2: El GPS y el APK

### 1. ¿Qué agregó `expo prebuild` al `AndroidManifest.xml` y de dónde lo sacó?
`npx expo prebuild` agregó los permisos de ubicación requeridos por el sistema operativo Android:
* `<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />`
* `<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />`

Expo obtuvo esta configuración automáticamente a partir de la dependencia `expo-location` y su plugin nativo definido en la configuración del proyecto (`app.json` / `package.json`), generando la estructura nativa correspondiente dentro de `android/app/src/main/AndroidManifest.xml`.

### 2. ¿Qué hace la app si se niega el permiso de ubicación y por qué es importante?
Cuando el usuario rechaza el permiso (`status !== 'granted'`), el hook `useDistancia` cambia su estado a `'sin-permiso'`, evita llamar a `getCurrentPositionAsync()` y muestra el mensaje **"Sin permiso de ubicación"** en el encabezado, mientras el catálogo de clases continúa funcionando normalmente.
