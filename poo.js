class mascota {
    constructor(nombre, tipo, edad) { 
        this.nombre = nombre;
        this.tipo = tipo;           //caractriasticas
        this.edad = edad;
    }
    presentarse() {
        console.log(`Soy ${this.nombre}, un ${this.tipo} de ${this.edad} años`);
    }
    cumplirAnios() {
    this.edad += 1;
    console.log(`el ${this.tipo} ahora tiene ${this.edad} años`);
}
}

const mascota1 = new mascota("Firulais", "perro", 3);   //instancia
mascota1.presentarse();
mascota1.cumplirAnios();
mascota1.presentarse();