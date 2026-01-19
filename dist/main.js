import { calcularPrestamo } from "./calculos.js";
const form = document.getElementById("form-prestamo");
const resultado = document.getElementById("resultado");
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const monto = Number(document.getElementById("monto").value);
    const cuotas = Number(document.getElementById("cuotas").value);
    const calculo = calcularPrestamo({ monto, cuotas });
    resultado.innerHTML = `
    <p>Usted debe pagar <strong>${cuotas}</strong> cuotas de 
    <strong>$${calculo.cuota}</strong></p>
    <p><strong>Monto total a pagar:</strong> $${calculo.total}</p>
  `;
});
