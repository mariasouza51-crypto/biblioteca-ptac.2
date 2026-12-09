// Event bus simples — padrão Observer.
// Quem dispara uma ação chama emit(); quem quer ser avisado chama subscribe().
// Os dois lados não se conhecem e não trocam props.

// Guarda, para cada nome de evento, o conjunto de funções interessadas
const listeners = new Map();

/**
 * Inscreve uma função para receber um evento.
 * @param {string} eventName - nome do evento (ex.: "activity")
 * @param {(data: any) => void} callback - função chamada a cada emit
 * @returns {() => void} função de cancelamento (unsubscribe)
 */
export function subscribe(eventName, callback) {
  if (!listeners.has(eventName)) {
    listeners.set(eventName, new Set());
  }
  listeners.get(eventName).add(callback);

  // Quem se inscreve recebe de volta a forma de se desinscrever
  return function unsubscribe() {
    listeners.get(eventName)?.delete(callback);
  };
}

/**
 * Publica um evento para todos os inscritos.
 * @param {string} eventName - nome do evento
 * @param {any} data - dados entregues a cada inscrito
 */
export function emit(eventName, data) {
  listeners.get(eventName)?.forEach((callback) => callback(data));
}
