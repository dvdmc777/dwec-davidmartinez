/*
  Tarea 9 · DWEC · David Martínez Castro
  Laboratorio de eventos.
*/

console.log("app.js cargado");


// ============================================================
// Ejercicio 1 · Tres formas de enganchar un evento
// ============================================================

const registro1 = document.querySelector("#registro1");

function anotar1(forma, texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "py-1");
  const negrita = document.createElement("strong");
  negrita.textContent = forma;
  li.append(negrita, `: ${texto}`);
  registro1.append(li);
  console.log(`Ejercicio 1 · ${forma}: ${texto}`);
}

function formaAtributo() {
  anotar1("atributo onclick", "mezcla HTML y JavaScript; solo se ve en código antiguo");
}
const btnPropiedad = document.querySelector("#btnPropiedad");

btnPropiedad.onclick = () => {
  anotar1("propiedad onclick 1", "primer manejador");
};

btnPropiedad.onclick = () => {
  anotar1("propiedad onclick 2", "segundo manejador");
};
const btnListener = document.querySelector("#btnListener");

btnListener.addEventListener("click", () => {
  anotar1("propiedad addEventListener 1", "primer manejador");
});

btnListener.addEventListener("click", () => {
  anotar1("propiedad addEventListener 2", "segundo manejador");
});

const btnUnaVez = document.querySelector("#btnUnaVez");

btnUnaVez.addEventListener("click", (e) => {
  e.currentTarget.textContent = "Ya no responde";
  anotar1("propiedad addEventListener: ", "solo una vez");
}, { once: true });

function limpiarRegistro1() {
  registro1.textContent = "";
}

const limpiar1 = document.querySelector("#limpiar1");
limpiar1.addEventListener("click", () => {
  limpiarRegistro1();
});

// ============================================================
// Ejercicio 2 · Teclado
// ============================================================

const teclas = document.querySelector("#teclas");
const tecla = document.querySelector("#tecla");
const codigo = document.querySelector("#codigo");

function marcar(etiqueta, pulsada) {
  etiqueta.classList.toggle("text-bg-success", pulsada);
  etiqueta.classList.toggle("text-bg-light", !pulsada);
}

teclas.addEventListener("keydown", (e) => {
  tecla.textContent = e.key;
  codigo.textContent = e.code;

  marcar(document.querySelector("#mayus"), e.shiftKey);
  marcar(document.querySelector("#ctrl"), e.ctrlKey);
  marcar(document.querySelector("#alt"), e.altKey);
  console.log(e.key, e.code);
});


const soloCifras = document.querySelector("#soloCifras");
const aviso2 = document.querySelector("#aviso2");

soloCifras.addEventListener("keydown", (e) => {
  if ((e.key.length === 1 && isNaN(e.key) && !e.ctrlKey)) {
    e.preventDefault();
    aviso2.textContent = e.key + " no es una cifra: no se escribe";
  } else {
    aviso2.textContent = "";
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    limpiarRegistro1();
    registro3.textContent = "";
    teclas.value = "";
    tecla.textContent = "-";
    codigo.textContent = "-";
  }
});

// ============================================================
// Ejercicio 3 · Captura y burbujeo
// ============================================================

const registro3 = document.querySelector("#registro3");
const verCaptura = document.querySelector("#verCaptura");
const pararEnMedio = document.querySelector("#pararEnMedio");
let ultimoEvento = null;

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


const exterior = document.querySelector("#exterior");
const medio = document.querySelector("#medio");
const interior = document.querySelector("#interior");

const etiquetas = [exterior, medio, interior];
etiquetas.forEach((etiqueta) => {
  etiqueta.addEventListener("click", (e) => {
    if (pararEnMedio.checked && e.currentTarget.id === "medio") {
      e.stopPropagation();
      anotar3(e, "burbujeo");
      registro3.lastElementChild.append(" → stopPropagation()");
    } else {
      anotar3(e, "burbujeo");
    }
  });
  etiqueta.addEventListener("click", (e) => {
    if (verCaptura.checked) {
      anotar3(e, "captura")
    }
  }, true);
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
  const span = document.createElement("span");
  const button = document.createElement("button");
  li.classList.add("list-group-item", "d-flex", "align-items-center", "gap-2");
  span.classList.add("flex-grow-1");
  span.textContent = texto;
  button.classList.add("btn-close");
  button.type = "button";
  button.ariaLabel = "Borrar";
  li.append(span);
  li.append(button);
  ideas.append(li);
}

const formIdea = document.querySelector("#formIdea");
formIdea.addEventListener("submit", (e) => {
  e.preventDefault();
  if (idea.value.trim() === "") {
    idea.classList.add("is-invalid");
  } else {
    idea.classList.remove("is-invalid");
    crearIdea(idea.value.trim());
    console.log("creada")
    e.target.reset();
    actualizarTotal();
  }
});
idea.addEventListener("input", () => {
  idea.classList.remove("is-invalid");
});

ideas.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (li !== null) {
    if (e.target.classList.contains("btn-close")) {
      li.remove();
    } else {
      li.classList.toggle("text-decoration-line-through");
      li.classList.toggle("text-body-secondary");
    }
    actualizarTotal();
  }
})
actualizarTotal();


// ============================================================
// Ejercicio 5 · Comprobador con expresiones regulares
// ============================================================

const REGLAS = {
  dni: /^[0-9]{8}[A-Z]$/i,
  cp: /^(0[1-9]|[1-4]\d|5[0-2])\d{3}$/,
  telefono: /^[6-9]\d{8}$/,
  matricula: /^\d{4} ?[B-DF-HJ-NPR-TV-Z]{3}$/,
  correo: /^[\w.-]+@[\w.-]+\.[a-zA-Z]{2,}$/                                   // ya está hecha: es el modelo
};

const comprobador = document.querySelector("#comprobador");
const patron = document.querySelector("#patron");
comprobador.addEventListener("input", (e) => {
  patron.textContent = REGLAS[e.target.id];
  if (e.target.value.trim() === "") {
    e.target.classList.remove("is-valid", "is-invalid");
  } else {
    let validado = REGLAS[e.target.id].test(e.target.value);
    e.target.classList.toggle("is-valid", validado);
    e.target.classList.toggle("is-invalid", !validado);
  }
});
const ocultar = document.querySelector("#ocultar");
const expreg = /[6789][0-9]{8}/g;
const texto5 = document.querySelector("#texto5");
const resultado5 = document.querySelector("#resultado5");
const aviso5 = document.querySelector("#aviso5");
ocultar.addEventListener("click", () => {
  let contador = texto5.value.match(expreg);
  if (contador === null){
    aviso5.textContent = "Teléfonos ocultados: " + 0;
    return;
  }
  resultado5.textContent = texto5.textContent.replace(/[6789][0-9]{8}/g, "*********");
  aviso5.textContent = "Teléfonos ocultados: " + contador.length;
});

// ============================================================
// Ejercicio 6 · Preferencias en cookies
// ============================================================

const TREINTA_DIAS = 60 * 60 * 24 * 30;                      
const formPrefs = document.querySelector("#formPrefs");
const nombre6 = document.querySelector("#nombre6");

function guardarCookie(nombre, valor) {
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; max-age=${TREINTA_DIAS}; path=/; SameSite=Lax`;
}

function leerCookie(nombre) {
  
  let valor = document.cookie.split("; ").find((e) => e.startsWith(`${nombre}=`));

  let a;
  if (valor !== undefined){
    return decodeURIComponent(valor.slice(nombre.length+1));
  } else {
    return null;
  }
  
}

function borrarCookie(nombre) {
  document.cookie = `${nombre}=; max-age=0; path=/; SameSite=Lax`;
}

function aplicarTema(tema) {
  document.documentElement.setAttribute("data-bs-theme", tema === "oscuro" ? "dark" : "light");
}

const temaClaro = document.querySelector("#temaClaro");
const temaOscuro = document.querySelector("#temaOscuro");
const saludo = document.querySelector("#saludo");
const verCookies = document.querySelector("#verCookies");

function mostrarPreferencias() {
  const nombre = leerCookie("nombre");
  const tema = leerCookie("tema");

  if (tema === "claro") {
    aplicarTema("light");
    temaClaro.checked = true;
  } else if (tema === "oscuro") {    
    aplicarTema("oscuro");
    temaOscuro.checked = true;
  } else if (tema === null){
    aplicarTema("light");
    temaClaro.checked = true;
  }
  
  nombre !==null ? nombre6.value=nombre : nombre6.Value="";
  nombre!==null ? saludo.textContent = `Hola, ${nombre}. Tu tema es el ${tema}.`: saludo.textContent ="No hay preferencias guardadas.";

  document.cookie!== "" ?  verCookies.textContent=document.cookie : verCookies.textContent="(vacío)";
}

formPrefs.addEventListener("submit", (e)=>{
  e.preventDefault();

  if (nombre6.value.trim()===""){
    nombre6.classList.add("is-invalid");
    return;
  } else {
    nombre6.classList.remove("is-invalid");
    guardarCookie("nombre",nombre6.value);
    const seleccionado = document.querySelector("[name='tema']:checked").value;
    guardarCookie("tema", seleccionado);
    mostrarPreferencias();
  }  
});

const borrarPrefs = document.querySelector("#borrarPrefs");
borrarPrefs.addEventListener("click", ()=>{
  borrarCookie("nombre");
  borrarCookie("tema");
  formPrefs.reset();
  mostrarPreferencias();
});
mostrarPreferencias();
