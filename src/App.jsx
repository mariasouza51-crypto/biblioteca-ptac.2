
import { books } from "./data/books";
import "./App.css";

function App() {
  return (
    <div className="container">
      <header>
        <h1>Biblioteca Ipê</h1>
        <p>Seu espaço de leitura!</p>
      </header>

      <h2>Nosso catálogo</h2>

      <div className="book-list">
        {books.map((book) => (
          <div className="book-card" key={book.id}>
            <h3>{book.title}</h3>
            <p>Autor: {book.author}</p>
            <p>Gênero: {book.genre}</p>

            <span className={book.available ? "available" : "unavailable"}>
              {book.available ? "Disponível" : "Emprestado"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
