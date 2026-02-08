"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("------------------------------ EJERCICIO 1 ------------------------------");
class IMC {
    constructor(_cliente, _peso, _altura) {
        this.cliente = _cliente;
        this.peso = _peso;
        this.altura = _altura;
    }
    calcularIMC() {
        let IMC = (this.peso / (this.altura * this.altura));
        console.log("El cliente: " + this.cliente + " tiene un IMC de: " + IMC);
    }
}
let cliente = new IMC("Juan", 90, 1.70);
cliente.calcularIMC();
console.log("------------------------------ EJERCICIO 2 ------------------------------");
class Conversor {
    constructor(_temperatura, _escala) {
        this.temperatura = _temperatura;
        this.escala = _escala;
    }
    FaC() {
        let Celsius = (this.temperatura - 32) * 5 / 9;
        console.log(this.temperatura + "°F es igual a: " + Celsius + "°C");
    }
    CaF() {
        let Fahrenheit = (this.temperatura * 9 / 5) + 32;
        console.log(this.temperatura + "°C es igual a: " + Fahrenheit + "°F");
    }
    KaF() {
        let Fahrenheit = (this.temperatura - 273.15) * 9 / 5 + 32;
        console.log(this.temperatura + "K es igual a: " + Fahrenheit + "°F");
    }
    KaC() {
        let Celsius = this.temperatura - 273.15;
        console.log(this.temperatura + "K es igual a: " + Celsius + "°C");
    }
}
let conversor1 = new Conversor(100, "Fahrenheit");
conversor1.FaC();
let conversor2 = new Conversor(37, "Celsius");
conversor2.CaF();
let conversor3 = new Conversor(300, "Kelvin");
conversor3.KaF();
conversor3.KaC();
console.log("------------------------------ EJERCICIO 4 ------------------------------");
class Multa {
    constructor(_codigo, _Estudiante) {
        this.Estudiante = _Estudiante;
        this.Descripcion = "";
        this.Monto = 0;
        this.Codigo = _codigo;
        this.aplicarMulta(_codigo);
    }
    mostrarMulta() {
        console.log("Estudiante: " + this.Estudiante + ", Descripción: " + this.Descripcion + ", Monto: " + this.Monto);
    }
    aplicarMulta(codigo) {
        if (codigo === 1) {
            this.Descripcion = "Llegada tardia";
            this.Monto = 1;
            this.mostrarMulta();
        }
        else if (codigo === 2) {
            this.Descripcion = "Caminar por los pasillos durante en horario de clases";
            this.Monto = 3;
            this.mostrarMulta();
        }
        else if (codigo === 3) {
            this.Descripcion = "No andar vestimenta apropiada";
            this.Monto = 5;
            this.mostrarMulta();
        }
        else if (codigo === 4) {
            this.Descripcion = "No hacer uso adecuado de las instalaciones";
            this.Monto = 10;
            this.mostrarMulta();
        }
        else {
            this.Descripcion = "Código de multa no válido";
        }
    }
}
let multa = new Multa(1, "Angel Morataya");
let otraMulta = new Multa(2, "David Isleño");
let terceraMulta = new Multa(3, "Leslie Ramirez");
let cuartaMulta = new Multa(4, "Bexibeth Flores");
//# sourceMappingURL=index.js.map