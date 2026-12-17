/*
  Tarea 9 · DWEC · [Tu nombre y apellidos]
  Laboratorio de eventos.

  Cómo usar esta plantilla:
  · El HTML ya está hecho. Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · Los eventos, con addEventListener. El atributo onclick y la propiedad .onclick solo salen
    en el ejercicio 1, para compararlos.
  · Flechas en los callbacks; declaración, function nombre() { ... }, para las funciones con nombre.
    Dentro de una flecha, this NO es el elemento: usa e.target o e.currentTarget.
  · Los resultados se pintan en la página con createElement, textContent, classList y append.
    Nada de alert().
  · Cada ejercicio deja también su rastro en la consola con console.log().
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
  · El ejercicio 6 (cookies) solo funciona con Live Server, no abriendo el archivo con doble clic.
*/

console.log("app.js cargado");


// ============================================================
// Ejercicio 1 · Tres formas de enganchar un evento
// ============================================================

const registro1 = document.querySelector("#registro1");

// Ya está hecha: escribe una línea en el registro del ejercicio 1
function anotar1(forma, texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "py-1");
  const negrita = document.createElement("strong");
  negrita.textContent = forma;
  li.append(negrita, `: ${texto}`);
  registro1.append(li);
  console.log(`Ejercicio 1 · ${forma}: ${texto}`);
}

// Forma 1: el atributo onclick del HTML llama a esta función. Ya está hecha: es el modelo
function formaAtributo() {
  anotar1("atributo onclick", "mezcla HTML y JavaScript; solo se ve en código antiguo");
}

const btnPropiedad = document.querySelector("#btnPropiedad");

btnPropiedad.onclick = () => {
  anotar1("propiedad .onclick", "primer manejador");
};

btnPropiedad.onclick = () => {
  anotar1("propiedad .onclick", "segundo manejador");
};

const btnListener = document.querySelector("#btnListener");

btnListener.addEventListener("click", () => {
  anotar1("addEventListener", "primer manejador");
});

btnListener.addEventListener("click", () => {
  anotar1("addEventListener", "segundo manejador");
});

const btnUnaVez = document.querySelector("#btnUnaVez");

btnUnaVez.addEventListener(
  "click",
  (e) => {
    anotar1("addEventListener once", "responde solo al primer clic");
    console.log("target:", e.target, "currentTarget:", e.currentTarget);
    e.currentTarget.textContent = "Ya no responde";
  },
  { once: true }
);

// Ya está hecha: vacía el registro (también la usa el atajo del ejercicio 2)
function limpiarRegistro1() {
  registro1.textContent = "";
}

document.querySelector("#limpiar1").addEventListener("click", () => {
  limpiarRegistro1();
});


// ============================================================
// Ejercicio 2 · Teclado
// ============================================================

const teclas = document.querySelector("#teclas");
const tecla = document.querySelector("#tecla");
const codigo = document.querySelector("#codigo");

// Ya está hecha: enciende (verde) o apaga la etiqueta de una tecla modificadora
function marcar(etiqueta, pulsada) {
  etiqueta.classList.toggle("text-bg-success", pulsada);
  etiqueta.classList.toggle("text-bg-light", !pulsada);
}

const mayus = document.querySelector("#mayus");
const ctrl = document.querySelector("#ctrl");
const alt = document.querySelector("#alt");

teclas.addEventListener("keydown", (e) => {
  tecla.textContent = e.key;
  codigo.textContent = e.code;

  marcar(mayus, e.shiftKey);
  marcar(ctrl, e.ctrlKey);
  marcar(alt, e.altKey);

  console.log(`Ejercicio 2 · e.key: ${e.key}, e.code: ${e.code}`);
});

const soloCifras = document.querySelector("#soloCifras");
const aviso2 = document.querySelector("#aviso2");

soloCifras.addEventListener("keydown", (e) => {
  const esCaracter = e.key.length === 1;
  const esCifra = /[0-9]/.test(e.key);

  if (esCaracter && !esCifra && !e.ctrlKey) {
    e.preventDefault();
    aviso2.textContent = `«${e.key}» no es una cifra: no se escribe.`;
    console.log(`Ejercicio 2 · tecla cancelada: ${e.key}`);
    return;
  }

  aviso2.textContent = "";
});

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") {
    return;
  }

  limpiarRegistro1();
  registro3.textContent = "";
  ultimoEvento = null;

  teclas.value = "";
  tecla.textContent = "–";
  codigo.textContent = "–";
  aviso2.textContent = "";

  marcar(mayus, false);
  marcar(ctrl, false);
  marcar(alt, false);

  console.log("Ejercicio 2 · registros y tecla limpiados con Escape");
});

// ============================================================
// Ejercicio 3 · Captura y burbujeo
// ============================================================

const registro3 = document.querySelector("#registro3");
const verCaptura = document.querySelector("#verCaptura");
const pararEnMedio = document.querySelector("#pararEnMedio");
let ultimoEvento = null;

// Ya está hecha: escribe en #registro3 la fase y la caja que está escuchando (e.currentTarget).
// El MISMO objeto event viaja por las tres cajas: si llega otro, es un clic nuevo y la lista empieza de cero.
function anotar3(e, fase) {
  if (e !== ultimoEvento) {
    registro3.textContent = "";
    ultimoEvento = e;
  }
  const li = document.createElement("li");
  li.textContent = `${fase} en ${e.currentTarget.id} (target: ${e.target.id})`;
  registro3.append(li);
  console.log(`Ejercicio 3 · ${li.textContent}`);
}

const cajas = document.querySelectorAll("#exterior, #medio, #interior");

cajas.forEach((caja) => {
  caja.addEventListener(
    "click",
    (e) => {
      if (verCaptura.checked) {
        anotar3(e, "captura");
      }
    },
    true
  );

  caja.addEventListener("click", (e) => {
    anotar3(e, "burbujeo");

    if (pararEnMedio.checked && e.currentTarget.id === "medio") {
      registro3.lastElementChild.append(" → stopPropagation()");
      e.stopPropagation();
      console.log("Ejercicio 3 · propagación detenida en medio");
    }
  });
});


// ============================================================
// Ejercicio 4 · Delegación: un solo manejador para toda la lista
// ============================================================

const ideas = document.querySelector("#ideas");
const idea = document.querySelector("#idea");

// Ya está hecha: cuenta las ideas tachadas y escribe «1 de 3» en #totalIdeas
function actualizarTotal() {
  const hechas = ideas.querySelectorAll(".text-decoration-line-through").length;
  document.querySelector("#totalIdeas").textContent = `${hechas} de ${ideas.children.length}`;
}

function crearIdea(texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "d-flex", "align-items-center", "gap-2");

  const span = document.createElement("span");
  span.classList.add("flex-grow-1");
  span.textContent = texto;

  const botonBorrar = document.createElement("button");
  botonBorrar.type = "button";
  botonBorrar.classList.add("btn-close");
  botonBorrar.setAttribute("aria-label", "Borrar");

  li.append(span, botonBorrar);
  ideas.append(li);

  console.log(`Ejercicio 4 · idea añadida: ${texto}`);
}

const formIdea = document.querySelector("#formIdea");

formIdea.addEventListener("submit", (e) => {
  e.preventDefault();

  const texto = idea.value.trim();

  if (texto === "") {
    idea.classList.add("is-invalid");
    console.log("Ejercicio 4 · no se añadió una idea vacía");
    return;
  }

  idea.classList.remove("is-invalid");
  crearIdea(texto);
  e.target.reset();
  actualizarTotal();
});

idea.addEventListener("input", () => {
  idea.classList.remove("is-invalid");
});

ideas.addEventListener("click", (e) => {
  const li = e.target.closest("li");

  if (li === null || !ideas.contains(li)) {
    return;
  }

  if (e.target.closest(".btn-close") !== null) {
    li.remove();
    console.log("Ejercicio 4 · idea borrada");
  } else {
    li.classList.toggle("text-decoration-line-through");
    li.classList.toggle("text-body-secondary");
    console.log("Ejercicio 4 · estado de idea cambiado");
  }
ideas.addEventListener("dblclick", (e) => {
  const li = e.target.closest("li");
  if (li === null || !ideas.contains(li) || e.target.closest(".btn-close") !== null) {
    return;
  }
  li.classList.toggle("border-warning");
  li.classList.toggle("border-2");
  const destacada = li.classList.contains("border-warning");
  console.log(`Ejercicio 4 · idea ${destacada ? "destacada" : "sin destacar"}`);
});  
  actualizarTotal();
});

actualizarTotal();


// ============================================================
// Ejercicio 5 · Comprobador con expresiones regulares
// ============================================================

// ^ y $: la expresión tiene que cubrir el texto entero, no solo un trozo
const REGLAS = {
  dni: /^[0-9]{8}[A-Z]$/i,                                    // ya está hecha: es el modelo
  cp: /^(0[1-9]|[1-4][0-9]|5[0-2])[0-9]{3}$/,
  telefono: /^[6789][0-9]{8}$/,
  matricula: /^[0-9]{4} ?[B-DF-HJ-NPR-TV-Z]{3}$/i,
  correo: /^[^\s@]+@[^\s@]+\.[A-Z]{2,}$/i
};

const comprobador = document.querySelector("#comprobador");
const patron = document.querySelector("#patron");

comprobador.addEventListener("input", (e) => {
  const campo = e.target;
  const expresion = REGLAS[campo.id];

  if (expresion === undefined) {
    return;
  }

  patron.textContent = String(expresion);

  if (campo.value.trim() === "") {
    campo.classList.remove("is-valid", "is-invalid");
    return;
  }

  const esValido = expresion.test(campo.value);

  campo.classList.toggle("is-valid", esValido);
  campo.classList.toggle("is-invalid", !esValido);

  console.log(`Ejercicio 5 · ${campo.id}: ${esValido ? "válido" : "no válido"}`);
});

const ocultar = document.querySelector("#ocultar");
const texto5 = document.querySelector("#texto5");
const resultado5 = document.querySelector("#resultado5");
const aviso5 = document.querySelector("#aviso5");

ocultar.addEventListener("click", () => {
  const expresion = /[6789][0-9]{8}/g;
  const coincidencias = texto5.value.match(expresion);
  const total = coincidencias === null ? 0 : coincidencias.length;

  resultado5.textContent = texto5.value.replace(expresion, "*********");
  aviso5.textContent = `Teléfonos ocultados: ${total}.`;

  console.log(`Ejercicio 5 · teléfonos ocultados: ${total}`);
});


// ============================================================
// Ejercicio 6 · Preferencias en cookies
// ============================================================

const TREINTA_DIAS = 60 * 60 * 24 * 30;                      // max-age va en segundos
const formPrefs = document.querySelector("#formPrefs");
const nombre6 = document.querySelector("#nombre6");

// Ya está hecha: crea o cambia UNA cookie (las demás siguen ahí). Es el modelo para escribirlas
function guardarCookie(nombre, valor) {
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; max-age=${TREINTA_DIAS}; path=/; SameSite=Lax`;
}


function leerCookie(nombre) {
const prefijo = `${nombre}=`;
  const cookie = document.cookie
    .split("; ")
    .find((parte) => parte.startsWith(prefijo));

  if (cookie === undefined) {
    return null;
  }

  return decodeURIComponent(cookie.slice(prefijo.length));
}


function borrarCookie(nombre) {
    document.cookie = `${nombre}=; max-age=0; path=/; SameSite=Lax`;
  console.log(`Ejercicio 6 · cookie borrada: ${nombre}`);
}

// Ya está hecha: pone toda la página en tema claro u oscuro (el atributo data-bs-theme de Bootstrap)
function aplicarTema(tema) {
  document.documentElement.setAttribute("data-bs-theme", tema === "oscuro" ? "dark" : "light");
}


function mostrarPreferencias() {
const nombre = leerCookie("nombre");
  const temaGuardado = leerCookie("tema");
  const tema = temaGuardado === "oscuro" ? "oscuro" : "claro";

  aplicarTema(tema);

  document.querySelector("#temaClaro").checked = tema === "claro";
  document.querySelector("#temaOscuro").checked = tema === "oscuro";

  nombre6.value = nombre === null ? "" : nombre;

  const saludo = document.querySelector("#saludo");

  if (nombre !== null) {
    saludo.textContent = `Hola, ${nombre}. Tu tema es el ${tema}.`;
  } else if (temaGuardado !== null) {
    saludo.textContent = `Tu tema es el ${tema}.`;
  } else {
    saludo.textContent = "No hay preferencias guardadas.";
  }

  document.querySelector("#verCookies").textContent =
    document.cookie || "(vacío)";
}

formPrefs.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = nombre6.value.trim();

  if (nombre === "") {
    nombre6.classList.add("is-invalid");
    return;
  }

  nombre6.classList.remove("is-invalid");

  const tema = formPrefs.querySelector("[name='tema']:checked").value;

  guardarCookie("nombre", nombre);
  guardarCookie("tema", tema);
  mostrarPreferencias();

  console.log("Ejercicio 6 · preferencias guardadas");
});

document.querySelector("#borrarPrefs").addEventListener("click", () => {
  borrarCookie("nombre");
  borrarCookie("tema");

  formPrefs.reset();
  nombre6.classList.remove("is-invalid");
  mostrarPreferencias();

  console.log("Ejercicio 6 · preferencias borradas");
});

// Al cargar la página: lo que haya guardado de la otra vez
mostrarPreferencias();
