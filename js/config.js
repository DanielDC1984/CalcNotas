const STORAGE_KEY = 'calc_escala_params_v1';

export const DEFAULTS = {
  minima: 30,
  maxima: 100,
  ejercicios: 10
};

export function guardarParametros(params) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(params));
}

export function cargarParametros() {
  try {
    const guardado = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return guardado ? { ...DEFAULTS, ...guardado } : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
}
