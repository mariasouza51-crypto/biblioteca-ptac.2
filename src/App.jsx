
import { books } from "./data/books";

function App() {
  return (
    <div>
      <h1>Biblioteca Ipê</h1>
      <p>Bem-vindo à nossa biblioteca digital!</p>

      <h2>Nosso catálogo</h2>

      {books.map((book) => (
        <div key={book.id}>
          <h3>{book.title}</h3>
          <p>Autor: {book.author}</p>
          <p>Gênero: {book.genre}</p>
          <p>{book.available ? "Disponível" : "Emprestado"}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
