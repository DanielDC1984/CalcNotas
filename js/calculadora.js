export function calcularEscala(minima, maxima, cantidadEjercicios) {
  if (isNaN(minima) || isNaN(maxima) || isNaN(cantidadEjercicios)) {
    return { error: 'Ingrese valores numéricos válidos.' };
  }
  if (cantidadEjercicios < 1) {
    return { error: 'La cantidad de ejercicios debe ser al menos 1.' };
  }
  if (maxima <= minima) {
    return { error: 'La nota máxima debe ser mayor que la nota mínima.' };
  }

  const saldo = maxima - minima;
  const valorPorEjercicio = saldo / cantidadEjercicios;
  const escala = [];

  for (let correctas = 0; correctas <= cantidadEjercicios; correctas++) {
    const exacta = minima + (correctas * valorPorEjercicio);
    escala.push({
      correctas,
      exacta: Number(exacta.toFixed(2)),
      redondeada: Math.round(exacta)
    });
  }

  return {
    error: null,
    saldo,
    valorPorEjercicio: Number(valorPorEjercicio.toFixed(4)),
    escala
  };
}
