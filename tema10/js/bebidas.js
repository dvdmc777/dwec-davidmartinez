/*
  Tarea 10 · DWEC · David Martínez Castro
  bebidas.js: la FACTORÍA y los DECORADORES (parte del modelo).

  Las clases no se exportan: fuera de este módulo nadie hace new Cafe().
  Quien quiera una bebida se la pide a la fábrica, crearBebida("cafe").
  Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
*/

// ============================================================
// Las bebidas y su fábrica (vienen hechas)
// ============================================================

class Cafe {
  constructor() {
    this.nombre = "Café";
  }

  precio() {
    return 1.2;
  }
}

class Te {
  constructor() {
    this.nombre = "Té";
  }

  precio() {
    return 1;
  }
}

class Chocolate {
  constructor() {
    this.nombre = "Chocolate";
  }

  precio() {
    return 1.5;
  }
}

class Especial {
  constructor() {
    this.nombre = "Especial David";
  }

  precio() {
    const especial = this.nombre.split(" ");
    let precio = 1.00;
    for(let i = 0; i<especial[1].length;i++){
      precio += 0.10;
    }
    return precio;
  }
}
export function crearBebida(tipo) {
  switch (tipo) {
    case "cafe":
      return new Cafe();
    case "te":
      return new Te();
    case "chocolate":
      return new Chocolate();
    case "especial":
      return new Especial();
    default:
      console.error(`crearBebida: no tenemos «${tipo}» en la carta`);
      return null;
  }
}


// ============================================================
// Los decoradores
// Cada uno envuelve una bebida y devuelve otra con el mismo aspecto (nombre y precio()),
// pero con algo más. Como devuelven lo mismo que reciben, se pueden encadenar.
// ============================================================

export function conLeche(bebida) {
  return {
    nombre: `${bebida.nombre} con leche`,
    precio() {
      return bebida.precio() + 0.2;         
    }
  };
}

export function conAzucar(bebida) {
  return {
    nombre: `${bebida.nombre} con azúcar`,
    precio() {
      return bebida.precio() + 0.1;
    }
  };
}

export function conNata(bebida) {
  return {
    nombre: `${bebida.nombre} con nata`,
    precio() {
      return bebida.precio() + 0.4;
    }
  };
}


export function conCanela(bebida) {
  return {
    nombre: `${bebida.nombre} con canela`,
    precio() {
      return bebida.precio() + 0.5;        
    }
  };
}


export function anadirExtra(bebida, extra) {
  const DECORADORES = { leche: conLeche, azucar: conAzucar, nata: conNata, canela: conCanela };
  return DECORADORES[extra](bebida);
}
