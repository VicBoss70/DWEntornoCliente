# Tarea 9 · Laboratorio de eventos

**Autor:** [Héctor Sascha Garía Rodríguez] · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

En esta práctica fui completando seis ejercicios dentro de la misma página. Empecé comparando qué pasa al pulsar botones y terminé guardando preferencias en cookies. Para ver los resultados usé la propia página y los mensajes de la consola; no tuve que recurrir a ventanas `alert()`.

La abro desde VS Code con **Live Server** y pulso **Go Live**. Esto es necesario para el último ejercicio, porque las preferencias se guardan en cookies y no funcionan igual si abro el HTML con doble clic. Para ver los mensajes de `console.log()`, abro las herramientas del navegador con F12.

## Capturas

Las imágenes que aparecen ahora son todavía los carteles de ejemplo de la plantilla. Tengo que sustituirlas por capturas de mi página funcionando y conservar estos nombres de archivo.

### a) Página recién cargada

<img src="capturas/a-pagina.png" alt="Captura propia de la página recién cargada" width="600">

[Cuando añada mi captura: aquí se tiene que ver la página al abrirla, mi nombre en la barra superior y el mensaje inicial del ejercicio de cookies.]

### b) Ejercicios 1 y 2: eventos y teclado

<img src="capturas/b-ej1-ej2.png" alt="Captura propia de los ejercicios de eventos y teclado" width="600">

En el primer ejercicio vi la diferencia entre las dos formas de asignar el clic: con `.onclick` solo queda la segunda función que escribí, pero con `addEventListener` se ejecutan las dos. Después usé `keydown` para enseñar la tecla pulsada. `e.key` muestra el carácter (por ejemplo, `A`) y `e.code` identifica la tecla física (por ejemplo, `KeyA`), así que pueden dar información distinta si cambio el idioma del teclado. **En mi captura pondré el resultado de pulsar los botones y la tecla que probé.**

### c) Ejercicios 3 y 4: captura, burbujeo y delegación

<img src="capturas/c-ej3-ej4.png" alt="Captura propia de captura, burbujeo y lista de ideas" width="600">

Al hacer clic en «interior», el evento pasa primero por «exterior», «medio» e «interior» durante la captura. Luego vuelve desde «interior» hacia fuera durante el burbujeo. Si activo «Parar en medio», se corta al llegar a esa caja y «exterior» ya no aparece al final. `target` sigue siendo el elemento donde empezó el clic; `currentTarget` cambia según la caja cuyo manejador se está ejecutando. Para las ideas dejé el manejador en la lista, así que también sirve para los elementos que se añaden después. **En mi captura pondré el orden que me salió y una idea nueva tachada.**

### d) Ejercicio 5: expresiones regulares

<img src="capturas/d-ej5-regex.png" alt="Captura propia del comprobador de expresiones regulares" width="600">

En el comprobador cada campo tiene su propia regla. Por ejemplo, `612345678` encaja como teléfono, pero `512345678` no, porque empieza por 5. Los símbolos `^` y `$` hacen que la expresión mire la cadena completa, no solo una parte. Al ocultar los teléfonos usé `g` para reemplazarlos todos; sin esa bandera solo cambiaría la primera coincidencia. **En mi captura mostraré campos que pasan y que fallan la comprobación.**

### e) Ejercicio 6: preferencias en cookies

<img src="capturas/e-ej6-cookies.png" alt="Captura propia de las preferencias guardadas" width="600">

En el último ejercicio guardo el nombre y el tema que elijo. Al recargar, `mostrarPreferencias()` vuelve a leer las cookies y deja la página con ese tema. `max-age` marca cuánto duran, `path=/` permite leerlas en la página y `SameSite=Lax` limita cuándo se envían en otras solicitudes. El botón de borrar las elimina poniendo su duración a cero. **En mi captura pondré el tema oscuro después de recargar y describiré las cookies que aparecen.**

## Reflexión

La delegación funciona porque el clic de una idea también sube por sus elementos contenedores hasta llegar a la lista. Así puedo gestionar las ideas nuevas sin poner un manejador en cada una. Las expresiones regulares me sirven para avisar enseguida si un dato tiene mal formato, aunque alguien puede saltarse esa comprobación desde el navegador. Por eso el servidor también tendría que validar los datos. En una cookie guardaría cosas sencillas, como el tema elegido; no guardaría contraseñas ni información privada.

## Fuentes

- [Eventos del DOM · MDN](https://developer.mozilla.org/es/docs/Web/API/Document_Object_Model/Events)
- [Expresiones regulares · MDN](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Regular_expressions)
- [Document.cookie · MDN](https://developer.mozilla.org/es/docs/Web/API/Document/cookie)

## Uso de IA

He usado ChatGPT para consultar cómo resolver algunos apartados y para ordenar la explicación de este README. He revisado el código que me propuso y lo estoy comparando con el enunciado. **Antes de entregar, completaré esta parte con los cambios que hice por mi cuenta y las pruebas que realicé en Live Server.**