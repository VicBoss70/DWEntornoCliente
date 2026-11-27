/*
  Tarea 8 · DWEC · [Tu nombre y apellidos]
  Formulario de inscripción.

  Cómo usar esta plantilla:
  · Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · Los ejercicios 1 a 3 son HTML: el formulario se valida y se envía solo, sin JavaScript.
  · Desde el ejercicio 4, la validación la haces tú: añade novalidate al <form>.
  · Los errores se escriben debajo de cada campo con mostrarError(); nada de alert().
  · Como en el tema 7: flechas en los callbacks. Dentro de ellos, this NO es el formulario:
    usa e.target o la constante form.
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
*/

console.log("app.js cargado");

const form = document.querySelector("#inscripcion");


// ============================================================
// Mostrar y quitar los errores junto al campo
// Cada campo está en un <div class="mb-3"> con su <div class="invalid-feedback">
// ============================================================

// Ya está hecha: es el modelo
function mostrarError(campo, mensaje) {
  campo.classList.add("is-invalid");                         // borde rojo de Bootstrap
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block");                            // visible también en los radio
}

function quitarError(campo) {
// Lo contrario de mostrarError: quita el borde rojo y vacía y oculta el mensaje
  // En los radio el error es de todo el grupo, así que se quita a todos
  const afectados = campo.type === "radio"
    ? form.querySelectorAll(`[name="${campo.name}"]`)
    : [campo];
  afectados.forEach((c) => c.classList.remove("is-invalid"));

  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = "";
  aviso.classList.remove("d-block");
}




// ============================================================
// Ejercicio 4 · El mensaje de cada error
// ============================================================

// El texto de cada campo obligatorio cuando está vacío. La clave es el name (o el id, si no tiene name)
const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  // TODO: email, email2, nacimiento, modalidad, taller y condiciones

  email: "Escribe tu correo electrónico.",
  email2: "Repite tu correo electrónico.",
  nacimiento: "Elige tu fecha de nacimiento.",
  modalidad: "Elige una modalidad.",
  taller: "Elige un taller.",
  condiciones: "Tienes que aceptar las condiciones."
};

function mensajeDe(campo) {
  // TODO: mira campo.validity y devuelve el texto que toque:
  //       · valueMissing → OBLIGATORIOS[campo.name || campo.id]
  //       · typeMismatch → el de un correo mal escrito
  //       · tooShort → «Escribe al menos N caracteres.» (campo.minLength)
  //       · patternMismatch, rangeUnderflow o rangeOverflow → campo.title
  //       · customError → campo.validationMessage (el de setCustomValidity)
    const v = campo.validity;
  if (v.valueMissing) {
    return OBLIGATORIOS[campo.name || campo.id];
  }
  if (v.typeMismatch) {
    return "Escribe un correo válido, por ejemplo nombre@dominio.es.";
  }
  if (v.tooShort) {
    return `Escribe al menos ${campo.minLength} caracteres.`;
  }
  if (v.patternMismatch || v.rangeUnderflow || v.rangeOverflow) {
    return campo.title;
  }
  if (v.customError) {
    return campo.validationMessage;
  }
  return "Revisa este campo.";
}


// ============================================================
// Ejercicio 4 · La validación al enviar
// Hasta que llegues a este ejercicio, deja la función vacía: el formulario se enviará solo
// ============================================================

form.addEventListener("submit", (e) => {
  // TODO 1: e.preventDefault(), para que no se envíe todavía.
  // TODO 2: coge todos los campos: e.target.querySelectorAll("input, select, textarea").
  // TODO 3: recórrelos con forEach. Si campo.checkValidity() es true, quitarError(campo);
  //         si no, mostrarError(campo, mensajeDe(campo)) y apúntate el primero que falla.
  // TODO 4: si alguno ha fallado, pon el foco en el primero (focus()) y no sigas (return).
  // TODO 5: si todo está bien, envíalo de verdad: e.target.submit().
    // De momento no se envía: primero compruebo yo los campos
    comprobarCorreos();
  e.preventDefault();

  const campos = e.target.querySelectorAll("input, select, textarea");
  let primeroQueFalla = null;

  campos.forEach((campo) => {
    if (campo.checkValidity()) {
      quitarError(campo);
    } else {
      mostrarError(campo, mensajeDe(campo));
      if (primeroQueFalla === null) {
        primeroQueFalla = campo;
      }
    }
  });

  if (primeroQueFalla !== null) {
    primeroQueFalla.focus();
    console.warn("Formulario con errores, primer fallo:", primeroQueFalla.id);
    return;
  }

  // Todo bien: ahora sí se envía de verdad (submit() no vuelve a lanzar este evento)
  console.log("Formulario correcto, enviando");
  e.target.submit();
});


// ============================================================
// Ejercicio 5 · Eventos de los campos
// ============================================================

// TODO: el contador de la textarea: con el evento "input" de #comentarios, escribe en #contador
//       cuántos caracteres lleva (value.length).
// El contador de caracteres de los comentarios
const comentarios = document.querySelector("#comentarios");
const contador = document.querySelector("#contador");
comentarios.addEventListener("input", () => {
  contador.textContent = comentarios.value.length;
});

// TODO: el nivel: con el evento "input" de #nivel, escribe su valor en #valorNivel.
// El valor del nivel, al lado de la barra
const nivel = document.querySelector("#nivel");
const valorNivel = document.querySelector("#valorNivel");
nivel.addEventListener("input", () => {
  valorNivel.textContent = nivel.value;
});
// TODO: comprobarCorreos(): si #email2 no está vacío y no coincide con #email, ponle un error propio con
//       setCustomValidity("Los dos correos no coinciden."); si coincide, quítaselo con setCustomValidity("").
//       Llámala en el evento "input" de los dos correos y también al empezar la validación del submit.
const email = document.querySelector("#email");
const email2 = document.querySelector("#email2");

// Si el segundo correo no coincide con el primero, le pongo un error propio
function comprobarCorreos() {
  if (email2.value !== "" && email2.value !== email.value) {
    email2.setCustomValidity("Los dos correos no coinciden.");
  } else {
    email2.setCustomValidity("");
  }
}

email.addEventListener("input", comprobarCorreos);
email2.addEventListener("input", comprobarCorreos);

const todosLosCampos = form.querySelectorAll("input, select, textarea");
todosLosCampos.forEach((campo) => {
  campo.addEventListener("input", () => {
    if (campo.checkValidity()) {
      quitarError(campo);
    }
  });
});

// Al borrar, quito los errores y vuelvo a poner el contador a 0 y el nivel a 5
form.addEventListener("reset", () => {
  email2.setCustomValidity("");
  todosLosCampos.forEach((campo) => quitarError(campo));
  contador.textContent = 0;
  valorNivel.textContent = 5;
  console.log("Formulario borrado");
});




// ============================================================
// Ejercicio 6 · Resumen con FormData
// ============================================================

// Enseña lo que viajaría al enviar el formulario
document.querySelector("#verResumen").addEventListener("click", () => {
  const datos = new FormData(form);
  const lista = document.querySelector("#resumen");
  lista.textContent = "";

  let total = 0;
  for (const [campo, valor] of datos) {
    const li = document.createElement("li");
    li.classList.add("list-group-item");
    li.textContent = `${campo}: ${valor === "" ? "(vacío)" : valor}`;
    lista.append(li);
    total++;
  }

  document.querySelector("#avisoResumen").textContent =
    `Hay ${total} datos. Falta «Repite el correo» porque ese campo no tiene name, y FormData solo recoge los campos que lo tienen.`;
  console.log("Resumen:", total, "datos");
});