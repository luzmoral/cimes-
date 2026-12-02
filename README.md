# Sistema de Hojas de Ruta Cimes

Aplicación web adaptable a computadora y celular. Se publica desde GitHub Pages y usa Firebase Authentication y Realtime Database para compartir las rutas entre dispositivos.

## Desarrollo local

```bash
npm ci
npm run dev
```

Para comprobar la compilación:

```bash
npm run build
```

## Publicar en GitHub Pages

1. Subí el proyecto a un repositorio de GitHub cuya rama principal se llame `main` o `master`.
2. En el repositorio, abrí **Settings → Pages** y elegí **GitHub Actions** como fuente.
3. La acción de este repositorio compila el sitio y lo publica cuando se actualiza `main` o `master`. También se puede iniciar manualmente desde **Actions**.
4. Abrí la dirección que aparece en **Settings → Pages** desde la computadora o el celular.

La página publicada debe servirse desde el artefacto compilado por GitHub Actions; no selecciones la raíz del código fuente como publicación por rama. Si aparece “Cargando el sistema de rutas…”, verificá en **Actions** que la última compilación y publicación haya terminado correctamente y que **Settings → Pages → Source** esté en **GitHub Actions**.

## Configuración de Firebase

La aplicación usa el proyecto configurado en `fisebase.js`. Los valores de configuración web se incluyen en el frontend; no son contraseñas. El acceso a los datos se limita mediante Authentication y las reglas de Realtime Database.

1. En Firebase Console, confirmá que Realtime Database esté creado.
2. En **Authentication → Sign-in method**, habilitá **Email/Password**.
3. En **Authentication → Users**, creá las cuentas autorizadas. La aplicación no permite que cualquiera se registre por su cuenta.
4. En **Authentication → Settings → Authorized domains**, agregá el dominio de GitHub Pages, por ejemplo `tu-usuario.github.io` (sin el nombre del repositorio).
5. En **Realtime Database → Rules**, publicá el contenido de `database.rules.json`.

El catálogo se guarda en `clientes`, la planificación semanal en `routePlans/current` y las visitas reales en `deliveryRecords/AAAA-MM`. El historial permite elegir mes y año, registrar visitas con fecha, cliente, camión, cantidad y resultado, y corregirlas o eliminarlas. Las visitas conservan una copia del nombre y la dirección del cliente aunque el catálogo cambie o se elimine ese cliente.

Los cambios del plan semanal se guardan automáticamente en Firebase; la pantalla muestra el estado del guardado y avisa antes de salir si quedan cambios pendientes.

Todos los usuarios autenticados comparten y pueden editar clientes, rutas e historial.

No subas claves de cuentas de servicio ni contraseñas al repositorio.
