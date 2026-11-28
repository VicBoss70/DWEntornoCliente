# Tarea 8 · Formulario de inscripción

**Héctor Sascha García Rodríguez** · Desarrollo Web en Entorno Cliente · 2.º DAW · Curso 2026/27

En esta práctica he montado un formulario para inscribirse en unas jornadas de desarrollo web. He trabajado con la validación de campos en HTML y JavaScript, los eventos del formulario y la lectura de los datos que se envían por GET. La interfaz utiliza Bootstrap y se adapta a distintos tamaños de pantalla.

## Cómo probarlo

Abre `index.html` en el navegador. También puedes abrir la carpeta con VS Code y usar Live Server. Prueba a enviar el formulario con campos vacíos y con datos válidos; en la página de inscripción recibida podrás ver los valores que han llegado en la URL.

## Qué incluye

- Datos personales: nombre, correo, repetición del correo, teléfono y fecha de nacimiento.
- Preferencias de inscripción: modalidad, taller, nivel de JavaScript, comentarios y aceptación de condiciones.
- Validación con las restricciones de HTML y mensajes junto a los campos. Al escribir, los errores se actualizan y los dos correos se comparan.
- Un contador para los comentarios y una lectura del nivel elegido en la barra.
- Un resumen creado con `FormData` para ver qué campos se enviarían. «Repite el correo» no aparece porque no tiene atributo `name`.
- `recibido.html` y `js/recibido.js`, que leen los parámetros de la URL con `URLSearchParams` y los muestran en una tabla.

## Un apunte sobre el envío

El formulario usa GET para que se pueda observar cómo viajan los datos en la dirección del navegador. Por eso los valores quedan visibles en la URL y no se deben enviar contraseñas ni información privada de esta manera. En una aplicación real, el servidor también tendría que validar los datos: la validación del navegador ayuda a quien rellena el formulario, pero se puede desactivar o evitar.

## Lo que me llevo

La validación en JavaScript permite explicar cada error al lado del campo y reaccionar mientras se escribe. La del navegador es rápida de añadir, pero sus mensajes dependen del navegador y se puede manipular desde las herramientas de desarrollo. Ninguna de las dos sustituye la validación en el servidor, que es la que debe proteger los datos recibidos. También he comprobado que dentro de un callback escrito como función flecha `this` no apunta al elemento que ha lanzado el evento; por eso uso `e.target` o una referencia al formulario.

## Fuentes

- [Validación de formularios en MDN](https://developer.mozilla.org/es/docs/Learn_web_development/Extensions/Forms/Form_validation)
- [FormData en MDN](https://developer.mozilla.org/es/docs/Web/API/FormData)
- [Bootstrap 5.3](https://getbootstrap.com/docs/5.3/)

## Uso de IA

He usado ChatGPT como apoyo para redactar este README a partir de los archivos de la práctica. He revisado el texto para que describa el código y el comportamiento que tiene el proyecto.
