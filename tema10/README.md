# Tarea 10 · Cafetería con patrones

**Autor:** [Hector Sascha Garcia Rodriguez] · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Esta carpeta contiene mi cafetería web del tema 10. En ella puedo elegir una bebida, añadir extras y gestionar el pedido.

Cómo probarla:

1. Abro la carpeta `tema10` en Visual Studio Code.
2. Inicio Live Server desde `index.html`.
3. Abro la consola del navegador con F12 para ver los mensajes.
4. Elijo una bebida y, si quiero, marco uno o varios extras.
5. Pulso **Añadir al pedido** para ver la bebida, el precio y el total.
6. Uso la × para quitar una bebida o pulso **Vaciar** para borrar el pedido

## Capturas

### a) Ejercicio 1: los módulos

<img src="capturas/a-modulos.png" alt="La cafetería con mi nombre y la consola con el error de crearBebida" width="600">

[Al escribir crearBebida("cafe") en la consola aparece ReferenceError: crearBebida is not defined. La función está exportada desde bebidas.js, pero pertenece al ámbito de ese módulo y no se convierte en una variable global]

### b) Ejercicio 2: mi bebida y mi extra

<img src="capturas/b-especial.png" alt="La carta con mi bebida especial y mi extra, y un pedido con ellas" width="600">

[Mi bebida especial cuesta 1,50 € porque parte de 1 € y suma 0,10 € por cada una de las cinco letras de mi nombre. Con canela cuesta 1,80 €: el extra añade 0,30 €]

### c) Ejercicio 3: el pedido avisa

<img src="capturas/c-firma.png" alt="El pedido después de quitar una bebida, con mi firma y el registro" width="600">

[Al quitar una bebida, pintarPedido actualiza las líneas y el total, pintarContador actualiza el contador, anotar añade una entrada al registro y firmar actualiza la firma]

## Uso de IA

[Usé ChatGPT para aclarar el enunciado, organizar la tarea por apartados y recibir ejemplos de código. Revisé e incorporé los cambios en VS Code, personalicé la cafetería con mis datos y comprobé el resultado con Live Server y la consola del navegador.]
