import { calcularPrestamo } from "./calculos.js";

const form = document.getElementById("form-prestamo") as HTMLFormElement;
const resultado = document.getElementById("resultado") as HTMLDivElement;

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const monto = Number(
    (document.getElementById("monto") as HTMLInputElement).value
  );

  const cuotas = Number(
    (document.getElementById("cuotas") as HTMLInputElement).value
  );

  const calculo = calcularPrestamo({ monto, cuotas });

  resultado.innerHTML = `
    <p>Usted debe pagar <strong>${cuotas}</strong> cuotas de 
    <strong>$${calculo.cuota}</strong></p>
    <p><strong>Monto total a pagar:</strong> $${calculo.total}</p>
  `;
});
