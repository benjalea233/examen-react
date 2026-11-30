# Examen final: Tienda React con Firebase

Aplicación web desarrollada en **React** que contiene los 3 ejercicios del examen final:

1- **tienda online con carrito** construida con componentes de clase, estado y comunicación padre - hijo.
2- **formulario de contacto con validaciones** con datos guardados en **Firestore**.
3- registro de **cuentas de usuario** (Firebase Auth) con **foto de perfil** (Firebase Storage) estilos con **Bootstrap** y empaquetado como **APK Android** con **Cordova**.

| | |
|---|---|
| **Autor** | Benjamín López |
| **Asignatura** | Programación de Componentes |
| **Docente** | Mauricio Saavedra Hassan |
| **Repositorio** | https://github.com/benjalea233/examen-react |
| **Sitio desplegado** | https://examen-react233.netlify.app/ |
| **APK firmado** | [`apk/app-release.apk`](apk/app-release.apk) |

> Este documento reemplaza el video de presentación: explica el funcionamiento de cada ejercicio, muestra capturas del proceso, indica cómo verificar cada requisito y deja registro de las pruebas realizadas.

---

## Contenidos

1- [Guía rápida para el evaluador](#1-guía-rápida-para-el-evaluador)
2- [Tecnologías utilizadas](#2-tecnologías-utilizadas)
3- [Estructura del proyecto](#3-estructura-del-proyecto)
4- [Recorrido por la aplicación](#4-recorrido-por-la-aplicación)
5- [Ejercicio 1: tienda y carrito](#5-ejercicio-1-tienda-y-carrito)
6- [Ejercicio 2: formulario y Firestore](#6-ejercicio-2-formulario-y-firestore)
7- [Ejercicio 3: Bootstrap, Auth, Storage y APK](#7-ejercicio-3-bootstrap-auth-storage-y-apk)
8- [Mapa de rutas](#8-mapa-de-rutas)
9- [Modelo de datos en Firebase](#9-modelo-de-datos-en-firebase)
10- [Conceptos de React aplicados](#10-conceptos-de-react-aplicados)
11- [Seguridad](#11-seguridad)
12- [Instalación y ejecución](#12-instalación-y-ejecución)
13- [Configuración de Firebase](#13-configuración-de-firebase)
14- [Generación del APK con Cordova](#14-generación-del-apk-con-cordova)
15- [Despliegue en Netlify](#15-despliegue-en-netlify)
16- [Problemas encontrados y soluciones](#16-problemas-encontrados-y-soluciones)
17- [Decisiones de diseño](#17-decisiones-de-diseño)
18- [Limitaciones y posibles mejoras](#18-limitaciones-actuales-y-posibles-mejoras)
19- [Créditos](#19-créditos)

---

## 1. Guía rápida para el evaluador

Para revisar el proyecto sin instalar nada:

1- Abra el **sitio desplegado** (enlace de Netlify). Las rutas usan `/#/`, por ejemplo `/#/tienda`.
2- **Tienda:** agregue productos al carrito, quite unidades y abra "Ver detalle" de un producto.
3- **Contacto:** envíe el formulario vacío para ver las validaciones, y luego uno correcto.
4- **Cuenta:** entre a "Registrarse" y cree una cuenta con cualquier correo y una contraseña de 6 caractéres o más. No hace falta que sea un correo real.
5- **Perfil:** suba una foto de perfil (imagen de hasta 2 MB) y recargue la página para comprobar la persistencia.
6- **APK:** descargue `apk/app-release.apk`, instálelo en un teléfono Android (o el emulador de Android Studio) y repita las pruebas anteriores.

Para ejecutarlo localmente, consulte la sección [Instalación y ejecución](#12-instalación-y-ejecución).

---

## 2. Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| React (Vite) | Interfaz de usuario, componentes de clase y funcionales |
| react-router-dom | Enrutamiento con y sin parámetros (`HashRouter`) |
| simple-react-validator | Validación de formularios |
| Bootstrap 5 | Estilos y diseño responsivo |
| Firebase Firestore | Base de datos para los formularios de contacto |
| Firebase Authentication | Registro e inicio de sesión con correo y contraseña |
| Firebase Storage | Foto de perfil de cada usuario |
| Apache Cordova | Empaquetado como aplicación Android (APK) |
| Netlify | Despliegue de la versión web |

---

## 3. Estructura del proyecto

```
examen-react/
├── apk/                    # APK firmado
├── cordova/                # proyecto Cordova
├── docs/img/               # capturas usadas en este README
├── src/
│   ├── assets/img/         # imágenes de los productos
│   ├── components/         # Carrito, FormularioContacto, ListaProductos,
│   │                       # Navbar, Producto, RutaProtegida
│   ├── context/            # AuthContext (sesión compartida)
│   ├── data/               # productos.js
│   ├── pages/              # Inicio, Tienda, DetalleProducto, Formulario,
│   │                       # Login, Registro, Perfil, NoEncontrado
│   ├── utils/              # erroresAuth.js (traducción de errores al español)
│   ├── firebase.js         # inicialización de Firebase
│   ├── App.jsx             # definición de rutas
│   └── main.jsx            # punto de entrada (HashRouter y AuthProvider)
├── .env.example            # plantilla para las variables de entorno
├── package.json
└── vite.config.js
```

---

## 4. Recorrido por la aplicación

| | |
|---|---|
| ![Inicio](docs/img/01-inicio.png) **Figura 1.** Página de inicio. | ![Tienda](docs/img/02-tienda.png) **Figura 2.** Tienda con el carrito a la derecha. |
| ![Carrito](docs/img/03-carrito.png) **Figura 3.** Carrito con varios productos y total. | ![Detalle](docs/img/04-detalle.png) **Figura 4.** Detalle de producto (`/#/producto/3`). |
| ![Formulario con errores](docs/img/05-form-errores.png) **Figura 5.** Formulario con errores de validación. | ![Formulario enviado](docs/img/06-form-exito.png) **Figura 6.** Formulario enviado correctamente. |
| ![Firestore](docs/img/07-firestore.png) **Figura 7.** Colección `contactos` en Firestore. | ![Registro](docs/img/08-registro.png) **Figura 8.** Registro de usuario. |
| ![Login](docs/img/09-login.png) **Figura 9.** Inicio de sesión con error. | ![Perfil](docs/img/10-perfil.png) **Figura 10.** Perfil con foto cargada. |
| ![Storage](docs/img/11-storage.png) **Figura 11.** Foto almacenada en Firebase Storage. | ![Móvil](docs/img/12-movil.png) **Figura 12.** Vista responsiva con el menú colapsado. |
| ![APK](docs/img/13-apk.png) **Figura 13.** Aplicación corriendo en Android. | ![Verificación](docs/img/14-apksigner.png) **Figura 14.** Verificación de la firma del APK. |

---

## 5. Ejercicio 1: tienda y carrito

### Arquitectura de componentes

```mermaid
graph TD
    L["ListaProductos<br/>(clase)<br/>state: productos, carrito"]
    P["Producto<br/>(clase)"]
    C["Carrito<br/>(funcional)"]

    L -->|"props: producto, cantidadEnCarrito, onAgregar"| P
    L -->|"props: items, onQuitar, onVaciar"| C
    P -.->|"callback onAgregar(producto)"| L
    C -.->|"callbacks onQuitar(id) / onVaciar()"| L
```

Las líneas continuas son **props** (padre - hijo) y las punteadas son **callbacks** (hijo - padre). El estado vive únicamente en el padre, los hijos no lo modifican directamente, sino que le piden al padre que lo haga.

### Estado y `setState`

El padre guarda en su `state` la lista de productos y el carrito:

```jsx
this.state = {
  productos: [],
  carrito: [],
};
```

Cuando la actualización depende del valor anterior (como sumar una unidad), se usa la forma funcional de `setState`, que es la segura porque React puede agrupar varias actualizaciones:

```jsx
agregarAlCarrito = (producto) => {
  this.setState((estado) => {
    const existente = estado.carrito.find((i) => i.id === producto.id);

    if (existente) {
      // ya estaba: aumenta la cantidad sin mutar el arreglo original
      return {
        carrito: estado.carrito.map((i) =>
          i.id === producto.id ? { ...i, cantidad: i.cantidad + 1 } : i
        ),
      };
    }
    // no estaba: se agrega con cantidad 1
    return { carrito: [...estado.carrito, { ...producto, cantidad: 1 }] };
  });
};
```

El estado **nunca se modifica directamente**: siempre se crea un arreglo nuevo con `map`, `filter` o el operador de propagación (`...`).

### Ciclo de vida

| Método | Uso en `ListaProductos` |
|---|---|
| `componentDidMount` | Carga los productos en el estado cuando el componente ya está en pantalla |
| `componentDidUpdate` | Actualiza el título de la pestaña ("Tienda (n)") cuando cambian las cantidades del carrito |
| `componentWillUnmount` | Restaura el título al salir de la página |

### Listado con `map()` y `key`

```jsx
{productos.map((producto) => {
  const enCarrito = carrito.find((i) => i.id === producto.id);
  return (
    <div className="col" key={producto.id}>
      <Producto
        producto={producto}
        cantidadEnCarrito={enCarrito ? enCarrito.cantidad : 0}
        onAgregar={this.agregarAlCarrito}
      />
    </div>
  );
})}
```

La `key` usa el `id` del producto, no el índice del arreglo, para que React identifique correctamente cada elemento cuando la lista cambia.

### Renderizado condicional

- `Producto` muestra la insignia "n en el carrito" solo si la cantidad es mayor que 0.
- `Carrito` muestra "El carrito está vacío" cuando no hay productos, y el listado con el total en caso contrario.
- `DetalleProducto` muestra "Producto no encontrado" si el `id` de la URL no corresponde a ningún producto.

---

## 6. Ejercicio 2: formulario y Firestore

### Flujo de datos

```mermaid
sequenceDiagram
    actor U as Usuario
    participant F as FormularioContacto
    participant P as Página Formulario
    participant DB as Firestore

    U->>F: completa y envía el formulario
    F->>F: valida con react-simple-validator
    alt datos inválidos
        F-->>U: muestra los mensajes de error
    else datos válidos
        F->>P: onEnviar(datos)
        P->>DB: addDoc("contactos", datos + creadoEn)
        DB-->>P: documento creado
        P-->>U: mensaje de éxito
    end
```

### Validaciones del formulario de contacto

| Campo | Reglas | Mensaje de error |
|---|---|---|
| Nombre | Obligatorio, solo letras y espacios | "Solo se permiten letras y espacios." |
| Correo | Obligatorio, formato de correo válido | "Ingresa un correo válido." |
| Teléfono | Obligatorio, número chileno (regla personalizada) | "Ingresa un número válido (ej. +56 9 1234 5678)." |
| Asunto | Obligatorio (lista desplegable) | "Este campo es obligatorio." |
| Mensaje | Obligatorio, mínimo 10 caracteres | "El mensaje debe tener al menos 10 caracteres." |
| Términos | Casilla que debe estar marcada | "Debes aceptar los términos para continuar." |

La regla del teléfono es personalizada y acepta `+56 9 1234 5678`, `912345678` y `+56912345678`:

```jsx
telefonoChile: {
  message: "Ingresa un celular válido (ej. +56 9 1234 5678).",
  rule: (valor) => /^(\+?56)?\s?9\s?\d{4}\s?\d{4}$/.test(valor),
  required: true,
},
```

Detalles de comportamiento:

- Los campos se validan con `.trim()`, de modo que un texto hecho solo de espacios cuenta como vacío.
- Los errores aparecen al salir de un campo (`onBlur`) o al intentar enviar.
- Mientras se guarda, el botón se desactiva para evitar envíos duplicados.
- Un contador muestra los caracteres escritos en el mensaje.
- Si Firestore falla, se muestra un error y el formulario conserva lo escrito.

---

## 7. Ejercicio 3: Bootstrap, Auth, Storage y APK

### Bootstrap

Se usan la barra de navegación colapsable (`navbar-expand-md`), el sistema de grilla (`row`, `col-*`), tarjetas (`card`), formularios (`form-control`, `form-select`, `form-check`), alertas, insignias y la barra de progreso. En pantallas pequeñas el menú se convierte en un botón de hamburguemsa y las tarjetas se apilan.

### Autenticación

```mermaid
flowchart TD
    A["Usuario"] --> B{"¿Tiene sesión?"}
    B -- No --> C["/login o /registro"]
    C --> D["Firebase Auth<br/>(correo y contraseña)"]
    D -- correcto --> E["/perfil"]
    D -- error --> F["Mensaje de error en español"]
    B -- Sí --> E
    E --> G["Foto de perfil<br/>(Firebase Storage)"]
```

- **`AuthContext`** guarda el usuario actual y las funciones `registrar`, `iniciarSesion` y `cerrarSesion`. Escucha los cambios de sesión con `onAuthStateChanged`, y la suscripción se cancela al desmontar el componente.
- **`RutaProtegida`** espera a que Firebase termine de revisar la sesión (muestra un indicador de carga) y si no hay usuario, redirige a `/login` recordando la página que se quería visitar. Después de iniciar sesión, el usuario vuelve a esa página.
- **`Login` y `Registro`** usan las mismas validaciones que el formulario del Ejercicio 2. El registro exige contraseñas de al menos 6 caracteres que coincidan.
- **Errores:** `utils/erroresAuth.js` traduce los códigos de Firebase a mensajes en español (correo ya registrado, credenciales incorrectas, contraseña débil, demasiados intentos y error de conexión).
- La **barra de navegación** cambia según haya sesión ("Iniciar sesión" y "Registrarse" frente a "Perfil" y "Salir").

### Foto de perfil con Storage

```mermaid
flowchart LR
    A["Elegir imagen"] --> B{"¿Es imagen y<br/>pesa menos de 2 MB?"}
    B -- No --> C["Mensaje de error"]
    B -- Sí --> D["Vista previa local"]
    D --> E["uploadBytesResumable<br/>perfiles/uid/foto"]
    E --> F["Barra de progreso"]
    F --> G["getDownloadURL"]
    G --> H["updateProfile(photoURL)"]
    H --> I["Foto visible y persistente"]
```

- La imagen se valida **en el navegador** (tipo y tamaño) y **otra vez en el servidor** mediante las reglas de Storage.
- Cada usuario tiene una única foto en `perfiles/{uid}/foto` subir otra la reemplaza, de modo que no se acumulan archivos.
- La URL de descarga se guarda en el perfil de la cuenta (`photoURL`), por lo que la foto reaparece al recargar o volver a iniciar sesión.
- También es posible eliminar la foto: se borra de Storage y del perfil.
- Tuve que actualizar mi Firestore al Plan Blaze para esto, lo bueno es que me devolvieron los 24000 pesos del cargo retenido.

### APK

La aplicación se empaqueta con Cordova a partir de la compilación de Vite. Se generó un APK de depuración para las pruebas y un APK **firmado** para la entrega. El procedimiento completo está en la sección [Generación del APK con Cordova](#14-generación-del-apk-con-cordova).

---

## 8. Mapa de rutas

| Ruta | Página | Acceso | Parámetros |
|---|---|---|---|
| `/` | Inicio | Pública | Ninguno |
| `/tienda` | Tienda (Ejercicio 1) | Pública | Ninguno |
| `/producto/:id` | Detalle de producto | Pública | `id` del producto (se lee con `useParams`) |
| `/formulario` | Contacto (Ejercicio 2) | Pública | Ninguno |
| `/login` | Inicio de sesión | Pública (redirige a `/perfil` si ya hay sesión) | Ninguno |
| `/registro` | Registro | Pública (redirige a `/perfil` si ya hay sesión) | Ninguno |
| `/perfil` | Perfil y foto | **Protegida** (requiere sesión) | Ninguno |
| `*` | Página no encontrada | Pública | Ninguno |

Se usa `HashRouter`, por lo que las direcciones se ven como `/#/tienda`.

---

## 9. Modelo de datos en Firebase

### Firestore: colección `contactos`

| Campo | Tipo | Descripción |
|---|---|---|
| `nombre` | string | Nombre de quien escribe (máx. 100 caracteres) |
| `correo` | string | Correo de contacto (máx. 150 caracteres) |
| `telefono` | string | Celular de contacto |
| `asunto` | string | Consulta, Reclamo o Sugerencia |
| `mensaje` | string | Texto del mensaje (10 a 2000 caracteres) |
| `creadoEn` | timestamp | Fecha y hora asignadas por el servidor |

### Storage

```
perfiles/
└── {uid del usuario}/
    └── foto        (una sola imagen por usuario, máx. 2 MB)
```

### Authentication

Método **correo electrónico y contraseña**. Cada usuario tiene un `uid` único, que se usa como nombre de su carpeta en Storage.

---

## 10. Conceptos de React aplicados

| Concepto | Donde se usa |
|---|---|
| Componentes de clase | `ListaProductos`, `Producto` |
| Componentes funcionales | `Carrito`, `Navbar`, páginas, formularios |
| Props | `Producto`, `Carrito`, `FormularioContacto` |
| Estado (`state` / `useState`) | `ListaProductos`, formularios y `Perfil` |
| `setState` funcional | `agregarAlCarrito`, `quitarDelCarrito` |
| Ciclo de vida | `componentDidMount`, `componentDidUpdate`, `componentWillUnmount` |
| `useEffect` con limpieza | `AuthContext` (suscripción a la sesión), `Perfil` (vista previa de imagen) |
| `useRef` | Instancia del validador, selector de archivo |
| Context API | `AuthContext` y el hook `useAuth` |
| Renderizado condicional | Carrito vacío, insignia de cantidad, menú según sesión, errores y mensajes |
| Listas y `key` | Productos y artículos del carrito |
| Formularios controlados | Todos los formularios |
| Eventos | `onClick`, `onChange`, `onBlur`, `onSubmit` |
| Enrutamiento | `Routes`, `Route`, `NavLink`, `Link`, `Navigate` |
| Parámetros de ruta | `useParams` en `DetalleProducto` |
| Navegación programática | `useNavigate`, `useLocation` |
| Programación asíncrona | `async/await` con Firestore, Auth y Storage |

---

## 11. Seguridad

- **Reglas de Firestore:** solo se permite crear contactos con los campos esperados y longitudes válidas. La lectura, modificación y eliminación desde la aplicación está bloqueada. Los datos se consultan desde la consola de Firebase.
- **Reglas de Storage:** cada usuario solo puede leer, escribir y borrar **su propia** foto, que debe ser una imagen de menos de 2 MB. Cualquier otra ruta está bloqueada.
- **Validación en dos capas:** en el navegador, para dar respuesta inmediata, y en el servidor mediante las reglas por si alguien intenta saltarse la interfaz.
- **Secretos fuera del repositorio:** el archivo `.env`, el keystore de firma y `build.json` están en `.gitignore`. Se incluye `.env.example` como plantilla.
- **Claves de Firebase:** las claves de la configuración web no son secretas per se. La protección real está en las reglas de seguridad.
- **Alertas de costo:** el proyecto usa el plan Blaze (necesario para Storage) con las cuotas gratuitas, el bucket en una región con cuota gratuita (`us-east1`) y alertas de presupuesto en Google Cloud por si acaso llegase a alcanzar la cuota.

---

## 12. Instalación y ejecución

Requisitos: **Node.js 20 o superior**, **cordova-android 15.1.0** y **npm**.

```bash
git clone https://github.com/benjalea233/examen-react.git
cd examen-react
npm install
```

Crea el archivo `.env` a partir de la plantilla y completa tus datos de Firebase (ver la sección siguiente):

```bash
cp .env.example .env
```

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Abre `http://localhost:5173`. Para generar la versión de producción:

```bash
npm run build
```

| Script | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación de producción en `dist/` |
| `npm run build:cordova` | Compila y copia el resultado a `cordova/www` |
| `npm run lint` | Revisión de código con ESLint |

---

## 13. Configuración de Firebase

1. Crea un proyecto en [console.firebase.google.com](https://console.firebase.google.com) y registra una app web.
2. Copia los valores de `firebaseConfig` al archivo `.env`:

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

3. **Firestore:** créalo en modo producción y publica estas reglas:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /contactos/{contactoId} {
      allow create: if request.resource.data.keys().hasOnly(
          ['nombre', 'correo', 'telefono', 'asunto', 'mensaje', 'creadoEn'])
        && request.resource.data.nombre is string
        && request.resource.data.nombre.size() > 0
        && request.resource.data.nombre.size() <= 100
        && request.resource.data.correo is string
        && request.resource.data.correo.size() <= 150
        && request.resource.data.telefono is string
        && request.resource.data.asunto is string
        && request.resource.data.mensaje is string
        && request.resource.data.mensaje.size() >= 10
        && request.resource.data.mensaje.size() <= 2000;
      allow read, update, delete: if false;
    }
  }
}
```

4. **Authentication:** activa el método *Correo electrónico/contraseña*.
5. **Storage:** requiere el plan Blaze. Crea el bucket en modo producción, en una región con cuota gratuita (`us-east1`, `us-central1` o `us-west1`), y publica estas reglas:

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /perfiles/{uid}/foto {
      allow read: if request.auth != null && request.auth.uid == uid;
      allow create, update: if request.auth != null
        && request.auth.uid == uid
        && request.resource.size < 2 * 1024 * 1024
        && request.resource.contentType.matches('image/.*');
      allow delete: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

---

## 14. Generación del APK con Cordova

### Requisitos

| Herramienta | Versión usada |
|---|---|
| JDK | 17 |
| Android SDK | Command-line Tools, Build-Tools, Platform-Tools y una plataforma compatible con cordova-android |
| Gradle | Instalado en el sistema |
| Cordova CLI | 13.0.0 |

Se configuran las variables `JAVA_HOME` y `ANDROID_HOME`, y se agregan al `PATH` las carpetas `cmdline-tools/latest/bin` y `platform-tools`. El entorno se verifica con `cordova requirements` dentro de la carpeta `cordova/`: Java JDK, Android SDK, Android target y Gradle deben figurar como instalados.

### Compilación

La aplicación usa `base: "./"` en `vite.config.js`, para que las rutas de los archivos sean relativas.

```bash
# 1. compilar React y copiar el resultado a cordova/www
npm run build:cordova

# 2. APK de prueba (debug)
cd cordova
cordova build android

# 3. APK firmado (release)
cordova build android --release --buildConfig=build.json -- --packageType=apk
```

El APK firmado queda en `cordova/platforms/android/app/build/outputs/apk/release/app-release.apk`, y se copió a la carpeta `apk/` del proyecto.

### Firma

El archivo `build.json` (con la ruta y las contraseñas del keystore) y el keystore **no se incluyen en el repositorio** por seguridad. Para generar un keystore propio:

```bash
keytool -genkey -v -keystore examen.keystore -alias examen -keyalg RSA -keysize 2048 -validity 10000
```

Verificación de la firma:

```bash
apksigner verify --verbose app-release.apk
```

### Instalación en un dispositivo

Con la depuración USB activada:

```bash
adb install -r app-release.apk
```

---

## 15. Despliegue en Netlify

| Ajuste | Valor |
|---|---|
| Build command | `npm run build` |
| Publish directory | `dist` |
| Variables de entorno | Las seis `VITE_FIREBASE_*` (en *Site configuration → Environment variables*) |
| `NODE_VERSION` | `22` |

Como la aplicación usa `HashRouter`, no necesita reglas de redirección. El sitio se actualiza automáticamente con cada `push` a la rama `main`.

---

## 16. problemas encontrados y soluciones

| Problema | Causa | Solución |
|---|---|---|
| La tienda no cargaba | Había un error de tipeo en la prop (`roducto` en vez de `producto`) hacía que el hijo recibiera un valor indefinido | Corregí el nombre de la prop |
| El carrito mostraba nombres y cantidades vacías | Se usaba `items.nombre` (el arreglo) en vez de `item.nombre` (el elemento) dentro del `map` | corregí la variable usada |
| Las imágenes tenían extensión incorrecta | Los archivos `.jpg` eran en realidad WebP | Se renombraron a `.webp` |
| Rutas distintas en menú y definición (`/Tienda` y `/tienda`) | Inconsistencia de mayúsculas, este es un problema recurrente en mis trabajos. Detesto el Case Sensitive. | Se unificó a minúsculas |
| `source ~/.bashrc` fallaba con "Uso no soportado de '='" | Mi terminal usaba **fish**, que no entiende la sintaxis de bash | Configuré las variables en `~/.config/fish/config.fish` con `set -gx` y `fish_add_path` |
| `npm install -g cordova` daba `EACCES` | Node estába instalado en el sistema y npm intentaba escribir en `/usr/lib` | Configuré una carpeta global propia (`~/.npm-global`) para no usar `sudo` |
| `cordova requirements` fallaba con "missing cmdline-tools" y "Android target: not installed" | Faltaban las Command-line Tools y una plataforma Android en el SDK | las instalé desde el SDK Manager, junto con Build-Tools y Platform-Tools |
| Firebase Storage no funciona en el plan gratuito | Storage exige el plan Blaze para los buckets nuevos | Activé Blaze con cuota gratuita, bucket en `us-east1`, alertas de presupuesto y reglas que limitan tamaño y tipo de archivo para que no me llenen el storage y me empiecen a cobrar |

---

## 17. Decisiones de diseño

- **`HashRouter` en vez de `BrowserRouter`:** funciona sin configuración en Netlify y dentro del APK de Cordova, que carga la aplicación desde archivos locales.
- **Estado en el padre:** `ListaProductos` es el único que modifica el carrito. Los hijos solo piden cambios mediante callbacks, lo que mantiene un flujo de datos más simple.
- **Actualizaciones inmutables del estado:** nunca se modifica un arreglo existente: se crean copias con `map`, `filter` y el operador de propagación.
- **Context API para la sesión:** evita pasar el usuario por props a través de toda la aplicación.
- **Variables de entorno:** la configuración de Firebase no está escrita en el código.
- **Reglas de seguridad estrictas:** todo está bloqueado por defecto y solo se abre lo necesario.
- **Mensajes en español:** tanto las validaciones como los errores de Firebase se traducen para el usuario.

---

## 18. Limitaciones actuales y posibles mejoras

**Limitaciones**

- El carrito vive en el estado de `ListaProductos`, así que se vacía al salir de la tienda (por ejemplo, al abrir el detalle de un producto y volver).
- No hay verificación de correo ni recuperación de contraseña.
- Los mensajes de contacto solo pueden verse desde la consola de Firebase.
- La foto de perfil requiere el plan Blaze de Firebase.
- No hay proceso de compra real por obvios motivos.

**Mejoras posibles**

- Subir el estado del carrito a un contexto, o guardarlo en `localStorage`, para que persista entre páginas.
- Agregar recuperación de contraseña y verificación de correo con Firebase Auth.
- Guardar los carritos en Firestore, asociados a cada usuario.
- Mostrar un panel de administración para leer los mensajes de contacto.

---

## 19. Créditos

**Imágenes de productos**

- Teclado Redragon: https://www.weplay.cl/pub/media/wysiwyg/PRODUCTOS/IMAGENES/REDRAGON/6950376778932-01.jpg
- Mouse Logitech: https://www.lifemaxstore.cl/cdn/shop/files/p-910-005550-1-97e1791e-c2b7-4365-bb11-053f8d1bee57.jpg?v=1736346151
- Audifonos Redragon: https://media.falabella.com/falabellaCL/139860009_01/w=1004,h=1500,fit=pad
- Joystick 8bitdo: https://http2.mlstatic.com/D_NQ_NP_913133-MLA99523593040_122025-O.webp
- Webcam Logitech: https://media.falabella.com/falabellaCL/150597832_01/w=1500,h=1500,fit=cover
- Monitor Caixun (no lo compren, salió re malo): https://caixun.cl/wp-content/uploads/2024/08/C27F4F.png

- Desarrollado como evaluación final de programación de componentes.