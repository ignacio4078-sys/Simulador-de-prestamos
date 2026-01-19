import { Prestamo } from "./types.js";

const IVA = 0.21;          // 21%
const GANANCIA = 0.50;    // 20%

export function calcularPrestamo(prestamo: Prestamo) {
  const montoBase = prestamo.monto;

  const montoConIVA = montoBase * IVA;
  const montoGanancia = montoBase * GANANCIA;

  const montoFinal =
    montoBase +
    montoConIVA +
    montoGanancia;

  const cuota = montoFinal / prestamo.cuotas;

  return {
    cuota: Number(cuota.toFixed(2)),
    total: Number(montoFinal.toFixed(2))
  };
}
