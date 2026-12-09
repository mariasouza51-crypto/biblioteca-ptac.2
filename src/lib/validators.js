/**
 * Confere se o texto tem formato simples de e-mail: algo@algo.algo
 * (tem "@" e pelo menos um ponto depois dele, sem espaços).
 * @param {string} value - texto já sem espaços nas pontas
 * @returns {boolean}
 */
export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
