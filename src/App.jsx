
import { useState } from "react";
import { books } from "./data/books";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("Todos");

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    const matchesGenre =
      genre === "Todos" || book.genre === genre;

    return matchesSearch && matchesGenre;
  });

  return (
    <div className="container">
      <header>
        <h1>Biblioteca Ipê</h1>
        <p>Seu espaço de leitura!</p>
      </header>

      <h2>Nosso catálogo</h2>

      <div className="search-area">
        <input
          className="search-input"
          type="text"
          placeholder="Pesquisar livro ou autor..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="genre-select"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        >
          <option value="Todos">Todos os gêneros</option>
          <option value="Romance">Romance</option>
          <option value="Fantasia">Fantasia</option>
          <option value="Ficção científica">Ficção científica</option>
        </select>
      </div>

      <div className="book-list">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <div className="book-card" key={book.id}>
              <h3>{book.title}</h3>
              <p>Autor: {book.author}</p>
              <p>Gênero: {book.genre}</p>

              <span className={book.available ? "available" : "unavailable"}>
                {book.available ? "Disponível" : "Emprestado"}
              </span>
            </div>
          ))
        ) : (
          <p>Nenhum livro encontrado.</p>
        )}
      </div>
    </div>
  );
}

export default App;
