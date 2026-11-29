// src/lib/utils.js
export const sanitizeJson = (obj) => {
  return JSON.parse(JSON.stringify(obj, (key, value) => {
    if (typeof value === 'number') {
      if (Number.isNaN(value)) return null; // o 0, dependiendo de tu preferencia
      if (!Number.isFinite(value)) return null; // Infinity, -Infinity
    }
    return value;
  }));
};

// Recupera los parámetros que se usaron en una simulación guardada.
// Si es un registro antiguo (sin parámetros guardados), usa los del escenario base.
export const extraerParametros = (sim) => {
  const ej = Array.isArray(sim?.ejecucion_metodo) ? sim.ejecucion_metodo[0] : sim?.ejecucion_metodo
  const rr = Array.isArray(ej?.resultado_resumen) ? ej.resultado_resumen[0] : ej?.resultado_resumen
  const v = rr?.valor_json
  return v?.parametros || v?.parametros_modificados || sim?.escenario?.parametros_json || null
}
