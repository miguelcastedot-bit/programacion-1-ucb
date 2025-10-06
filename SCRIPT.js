// Simulación de evacuación del Titanic

class Pasajero {
  constructor(nombre, edad, genero, tipoBoleto) {
    this.nombre = nombre;
    this.edad = edad;
    this.genero = genero;
    this.tipoBoleto = tipoBoleto;
  }
  mostrarInfo() {
    return `${this.nombre}, ${this.edad} años, ${this.genero}, ${this.tipoBoleto}`;
  }
}

class BoteRescate {
  constructor(capacidad) {
    this.capacidad = capacidad;
    this.ocupantes = [];
  }
  agregarPasajero(pasajero) {
    if (this.ocupantes.length < this.capacidad) {
      this.ocupantes.push(pasajero);
    }
  }
  mostrarOcupantes() {
    console.log(`Bote (${this.ocupantes.length}/${this.capacidad}):`);
    this.ocupantes.forEach(p => console.log(" - " + p.mostrarInfo()));
  }
}

function evacuarPasajeros(pasajeros, botes) {
  pasajeros.sort((a, b) => {
    if (a.genero !== b.genero) return a.genero === "Femenino" ? -1 : 1;
    if (a.edad < 12 && b.edad >= 12) return -1;
    if (a.edad >= 12 && b.edad < 12) return 1;
    const prioridad = { "1ra Clase": 1, "2da Clase": 2, "3ra Clase": 3 };
    return prioridad[a.tipoBoleto] - prioridad[b.tipoBoleto];
  });

  const fuera = [];
  pasajeros.forEach(p => {
    const bote = botes.find(b => b.ocupantes.length < b.capacidad);
    if (bote) bote.agregarPasajero(p);
    else fuera.push(p);
  });

  botes.forEach(b => b.mostrarOcupantes());
  if (fuera.length) {
    console.log("\nPasajeros que quedaron fuera:");
    fuera.forEach(p => console.log(" - " + p.mostrarInfo()));
  }
}

const pasajeros = [
  new Pasajero("Ana", 25, "Femenino", "1ra Clase"),
  new Pasajero("Luis", 34, "Masculino", "2da Clase"),
  new Pasajero("María", 8, "Femenino", "3ra Clase"),
  new Pasajero("Carlos", 10, "Masculino", "3ra Clase"),
  new Pasajero("Elena", 40, "Femenino", "2da Clase"),
  new Pasajero("Pedro", 70, "Masculino", "1ra Clase"),
  new Pasajero("Lucía", 30, "Femenino", "3ra Clase"),
  new Pasajero("José", 18, "Masculino", "3ra Clase")
];

const botes = [new BoteRescate(4), new BoteRescate(3)];

evacuarPasajeros(pasajeros, botes);

// Fin de la simulación