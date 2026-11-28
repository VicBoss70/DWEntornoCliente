# Tarea 8 · Formulario de inscripción

<<<<<<< ours
**Autor:** [Tu nombre y apellidos] · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

> **Plantilla de la tarea 8.** Cómo usarla:
>
> 1. Copia esta carpeta en tu repositorio de DWEC y cámbiale el nombre a `tema08`.
> 2. Esta vez el formulario lo maquetas tú: `index.html` solo trae el primer campo, «nombre», como modelo. Los `id` que usa el JavaScript están en el enunciado.
> 3. `js/app.js` trae `mostrarError()` hecha y el resto con `TODO`; `js/recibido.js`, la lectura de un dato como modelo.
> 4. Flechas en los callbacks y, dentro de ellos, `e.target` en vez de `this`. Nada de `alert()`.
> 5. Sustituye las imágenes de `capturas/` por las tuyas, **con el mismo nombre**.
> 6. Todo lo que va entre [corchetes] es un hueco: cámbialo por lo tuyo. Al terminar, borra este aviso.

[Una o dos líneas: qué hay en esta carpeta y cómo se ve. Por ejemplo: abrir la carpeta en VS Code, pulsar **Go Live** y probar el formulario con la consola abierta (F12).]

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="El formulario vacío con mi nombre en la navbar" width="600">

[Tu nombre y el formulario completo, con sus dos fieldset.]

### b) Ejercicio 2: el mensaje del navegador

<img src="capturas/b-ej2-navegador.png" alt="El mensaje del navegador sobre un campo" width="600">

[Qué campo falla y qué dice el navegador. Qué pasó al quitar un required desde F12 y por qué hay que validar también en el servidor.]

### c) Ejercicio 3: lo que llega por GET

<img src="capturas/c-ej3-recibido.png" alt="recibido.html con los datos en la URL y en una tabla" width="600">

[Con la barra de direcciones a la vista. Qué viaja en la URL, qué campo no llega y por qué nunca mandarías una contraseña por GET.]

### d) Ejercicio 4: los errores, junto a cada campo

![Los errores debajo de cada campo](capturas/d-ej4-errores.png)

[Al menos cuatro errores distintos y de dónde sale cada mensaje.]

### e) Ejercicios 5 y 6: eventos y resumen

<img src="capturas/e-ej5-ej6.png" alt="El contador, el nivel, los correos que no coinciden y el resumen" width="600">

[El contador y el nivel después de escribir, el error de los correos y el resumen de FormData.]

## Reflexión

[De 5 a 8 líneas: ¿qué ganas validando con JavaScript en vez de dejarlo al navegador? ¿Por qué ni una ni otra bastan sin validar también en el servidor? ¿Qué pasa con `this` si el manejador del submit es una flecha?]

## Fuentes

- [Título de la página](https://enlace-a-la-fuente)

## Uso de IA

[Si has usado IA: qué herramienta, para qué y qué hiciste después con su respuesta. Si no la has usado, borra este apartado.]
=======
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
>>>>>>> theirs