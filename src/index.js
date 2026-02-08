"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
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
//# sourceMappingURL=index.js.map