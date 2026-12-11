/*
  Tarea 8 · DWEC · David Martínez Castro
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
  // TODO: lo contrario de mostrarError(): quita "is-invalid" al campo, vacía su .invalid-feedback
  //       y quítale "d-block".
  //       Ojo con los radio: el error es de todo el grupo. Si campo.type es "radio", quita "is-invalid"
  //       a todos los de su grupo: form.querySelectorAll(`[name="${campo.name}"]`).
}


// ============================================================
// Ejercicio 4 · El mensaje de cada error
// ============================================================

// El texto de cada campo obligatorio cuando está vacío. La clave es el name (o el id, si no tiene name)
const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  // TODO: email, email2, nacimiento, modalidad, taller y condiciones
  email: "Escribe tu email",
  email2: "Escribe otra vez tu email",
  nacimiento: "Escribe tu fecha de nacimiento",
  modalidad: "elige una modalidad",
  taller: "elige un taller",
  condiciones: "no"
};


function mensajeDe(campo) {

  if (campo.validity.valueMissing) {
    return OBLIGATORIOS[campo.name || campo.id];
  }
  if (campo.validity.typeMismatch) {
    return "Introduce un correo electrónico válido.";
  }
  if (campo.validity.tooShort) {
    return `Escribe al menos ${campo.minLength} caracteres.`;
  }
  if (campo.validity.patternMismatch) {
    return campo.title;
  }
  if (campo.validity.rangeUnderflow || campo.validity.rangeOverflow) {
    return campo.title;
  }
  if (campo.validity.customError) {
    return campo.validationMessage;
  }

  return "El valor no es valido";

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
  e.preventDefault();

  comprobarCorreos();

  const campos = e.target.querySelectorAll("input, select, textarea");
  let primerError = null;
  campos.forEach((campo) => {
    if (campo.checkValidity()) {
      quitarError(campo);
    } else {
      mostrarError(campo, mensajeDe(campo));
      if (primerError ===null) {
        primerError = campo;
      }
    }
  });

  if (primerError!==null) {
    primerError.focus();
    return;
  }

  e.target.submit();
});



// ============================================================
// Ejercicio 5 · Eventos de los campos
// ============================================================

// TODO: el contador de la textarea: con el evento "input" de #comentarios, escribe en #contador
//       cuántos caracteres lleva (value.length).

// TODO: el nivel: con el evento "input" de #nivel, escribe su valor en #valorNivel.

// TODO: comprobarCorreos(): si #email2 no está vacío y no coincide con #email, ponle un error propio con
//       setCustomValidity("Los dos correos no coinciden."); si coincide, quítaselo con setCustomValidity("").
//       Llámala en el evento "input" de los dos correos y también al empezar la validación del submit.

// TODO: que el error desaparezca en cuanto se corrige: a cada campo, un "input" que llame a quitarError()
//       si campo.checkValidity() ya es true.

// TODO: con el evento "reset" del formulario, quita los errores y vuelve a poner el contador a 0 y el nivel a 5.
// Seleccionamos los elementos


//contador de letras en comentarios:
const comentarios = document.querySelector("#comentarios");
const contador = document.querySelector("#contador");

const nivel = document.querySelector("#nivel");
const valorNivel = document.querySelector("#valorNivel");

comentarios.addEventListener("input", ()=> {
  contador.textContent = `${comentarios.value.length} de ${comentarios.maxLength} caracteres`;
});

nivel.addEventListener("input",() => {
  valorNivel.textContent = nivel.value;
});

//comprobar correos:
function comprobarCorreos() {
  const email = document.querySelector("#email");
  const email2 = document.querySelector("#email2");

  if (email.value !== email2.value) {
    email2.setCustomValidity("Los dos correos no coinciden.");
  } else {
    email2.setCustomValidity("");
  }
}

const email = document.querySelector("#email");
const email2 = document.querySelector("#email2");

email.addEventListener("input", comprobarCorreos);
email2.addEventListener("input", comprobarCorreos);

//que desaparezcan los errores:
const campos = form.querySelectorAll("input, select, textarea");
campos.forEach((campo)=>{
  campo.addEventListener("input",() => {
    if (campo.checkValidity()) {
      quitarError(campo);
    }
  });
});


//botón de borrar:
form.addEventListener("reset", () => {
  campos.forEach((campo) => {
    quitarError(campo);
  });
  contador.textContent = "0 de 300 caracteres";
  valorNivel.textContent = "5";
});