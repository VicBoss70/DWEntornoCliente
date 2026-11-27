/*
  Tarea 8 · DWEC · [Tu nombre y apellidos]
  recibido.html: lee lo que ha llegado por GET y lo pinta en la tabla.
  En una web real esto lo haría el servidor; aquí lo hacemos en el navegador para verlo.
*/

console.log("recibido.js cargado");

// location.search es la parte de la URL desde el ?, por ejemplo "?nombre=Luc%C3%ADa&taller=html"
console.log("Ha llegado:", location.search);

// URLSearchParams la separa en pares nombre → valor y decodifica las tildes y los espacios.
// El modelo: un dato suelto, por su name
const parametros = new URLSearchParams(location.search);
console.log("nombre =", parametros.get("nombre"));

const consulta = document.querySelector("#consulta");
const datos = document.querySelector("#datos");

// Lo que ha llegado en la URL, tal cual, o «(nada)» si viene vacío
consulta.textContent = location.search === "" ? "(nada)" : location.search;

// Una fila por dato. textContent y no innerHTML, porque son datos que vienen de fuera
let total = 0;
for (const [campo, valor] of parametros) {
  const fila = document.createElement("tr");

  const th = document.createElement("th");
  th.scope = "row";
  th.textContent = campo;

  const td = document.createElement("td");
  td.textContent = valor === "" ? "(vacío)" : valor;

  fila.append(th, td);
  datos.append(fila);
  total++;
}

if (total === 0) {
  document.querySelector("#sinDatos").classList.remove("d-none");
}
console.log(`recibido.js: han llegado ${total} datos`);
