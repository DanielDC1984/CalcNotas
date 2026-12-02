import { cargarParametros, guardarParametros } from './config.js';
import { calcularEscala } from './calculadora.js';

const inputMin = document.getElementById('txtMinima');
const inputMax = document.getElementById('txtMaxima');
const inputEjer = document.getElementById('txtEjercicios');
const tbody = document.getElementById('tbodyResultados');
const msgError = document.getElementById('msgError');
const lblSaldo = document.getElementById('lblSaldo');
const lblValor = document.getElementById('lblValorUnitario');
const btnCopiar = document.getElementById('btnCopiar');

let ultimaEscala = [];

function actualizarVista() {
  const minima = parseFloat(inputMin.value);
  const maxima = parseFloat(inputMax.value);
  const ejercicios = parseInt(inputEjer.value, 10);

  const resultado = calcularEscala(minima, maxima, ejercicios);

  if (resultado.error) {
    msgError.textContent = resultado.error;
    msgError.classList.remove('hidden');
    tbody.innerHTML = '';
    ultimaEscala = [];
    return;
  }

  msgError.classList.add('hidden');
  guardarParametros({ minima, maxima, ejercicios });

  lblSaldo.textContent = `${resultado.saldo} pts`;
  lblValor.textContent = `${resultado.valorPorEjercicio} pts`;
  ultimaEscala = resultado.escala;

  tbody.innerHTML = resultado.escala.map((fila) => {
    const aprobada = fila.redondeada >= 51;
    const badgeColor = aprobada
      ? 'bg-emerald-100 text-emerald-900 border-emerald-200'
      : 'bg-rose-100 text-rose-900 border-rose-200';

    return `
      <tr class="hover:bg-indigo-50/40 transition">
        <td class="py-2.5 px-4 font-bold text-slate-800">
          ${fila.correctas} ${fila.correctas === 1 ? 'correcta' : 'correctas'}
        </td>
        <td class="py-2.5 px-4 text-center font-mono text-slate-500">
          ${fila.exacta.toFixed(2)}
        </td>
        <td class="py-2.5 px-4 text-right">
          <span class="inline-block border ${badgeColor} font-black px-2.5 py-0.5 rounded-lg text-sm">
            ${fila.redondeada}
          </span>
        </td>
      </tr>
    `;
  }).join('');
}

btnCopiar.addEventListener('click', async () => {
  if (!ultimaEscala.length) return;
  const texto = ultimaEscala
    .map((f) => `${f.correctas} ${f.correctas === 1 ? 'correcta' : 'correctas'}: ${f.redondeada} pts (${f.exacta.toFixed(2)})`)
    .join('\n');

  await navigator.clipboard.writeText(texto);
  const original = btnCopiar.textContent;
  btnCopiar.textContent = '✅ ¡Copiado!';
  setTimeout(() => (btnCopiar.textContent = original), 1500);
});

[inputMin, inputMax, inputEjer].forEach((el) => el.addEventListener('input', actualizarVista));

// Inicializar valores guardados y registrar Service Worker
const iniciales = cargarParametros();
inputMin.value = iniciales.minima;
inputMax.value = iniciales.maxima;
inputEjer.value = iniciales.ejercicios;
actualizarVista();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(console.error);
}
