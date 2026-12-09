import { books, GENERO_TODOS } from "@/data/books";
import BookCard from "@/components/BookCard";

export default function BookGrid({ generoAtivo, emprestimos, onEmprestar }) {
  // Derivado do estado do App: não existe uma lista "filtrada" guardada em outro lugar
  const livrosVisiveis =
    generoAtivo === GENERO_TODOS
      ? books
      : books.filter((book) => book.genre === generoAtivo);

  if (livrosVisiveis.length === 0) {
    return <p className="text-stone-500 dark:text-stone-400">Nenhum livro neste gênero.</p>;
  }

  return (
    // Mobile-first: 1 coluna no celular, 2 no tablet (sm), 3 no desktop (md)
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      {livrosVisiveis.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          emprestado={emprestimos.includes(book.id)}
          onEmprestar={onEmprestar}
        />
      ))}
    </div>
  );
}
