import { books } from "@/data/books";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoanPanel({ emprestimos, onDevolver }) {
  // O estado guarda só ids; aqui eles viram livros (na ordem em que foram emprestados)
  const livrosEmprestados = emprestimos.map((id) => books.find((book) => book.id === id));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Empréstimos ativos</CardTitle>
      </CardHeader>
      <CardContent>
        {livrosEmprestados.length === 0 ? (
          <p className="text-sm text-stone-500 dark:text-stone-400">
            Nenhum livro emprestado. Use o botão Emprestar em um livro do catálogo.
          </p>
        ) : (
          <ul className="space-y-3">
            {livrosEmprestados.map((book) => (
              <li key={book.id} className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-medium">{book.title}</p>
                  <p className="truncate text-sm text-stone-500 dark:text-stone-400">{book.author}</p>
                </div>
                <Button size="sm" variant="outline" onClick={() => onDevolver(book)}>
                  Devolver
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
