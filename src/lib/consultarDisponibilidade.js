/**
 * Simula uma requisição ao servidor da biblioteca.
 * Devolve uma Promise que só resolve depois de alguns milissegundos.
 *
 * Ordem de execução (event loop):
 *  1. o código síncrono roda inteiro na call stack;
 *  2. quando a stack esvazia, as microtasks (Promise.then) rodam;
 *  3. só então o event loop pega uma macrotask (o callback do setTimeout).
 * Por isso quem chama esta função continua rodando antes da resposta chegar.
 *
 * @param {{ available: boolean }} book - livro consultado
 * @returns {Promise<boolean>} true se o livro está disponível para empréstimo
 */
export function consultarDisponibilidade(book) {
  return new Promise((resolve) => {
    // setTimeout agenda uma macrotask: o resultado chega depois de ~1,2 s
    setTimeout(() => resolve(book.available), 1200);
  });
}
