import { useState } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { consultarDisponibilidade } from "@/lib/consultarDisponibilidade";
import { emit } from "@/lib/eventBus";
import { cn } from "@/lib/utils";

// Cor do placeholder da capa por gênero (classes completas, para o Tailwind enxergar)
const coresPorGenero = {
  "Ficção científica": "bg-sky-200 text-sky-900 dark:bg-sky-900 dark:text-sky-100",
  Romance: "bg-rose-200 text-rose-900 dark:bg-rose-900 dark:text-rose-100",
  Fantasia: "bg-violet-200 text-violet-900 dark:bg-violet-900 dark:text-violet-100",
  História: "bg-amber-200 text-amber-900 dark:bg-amber-900 dark:text-amber-100",
  Tecnologia: "bg-emerald-200 text-emerald-900 dark:bg-emerald-900 dark:text-emerald-100",
  Poesia: "bg-orange-200 text-orange-900 dark:bg-orange-900 dark:text-orange-100",
};
const corPadrao = "bg-stone-200 text-stone-900 dark:bg-stone-700 dark:text-stone-100";

const mensagensDaConsulta = {
  carregando: "Consultando...",
  disponivel: "Disponível para empréstimo",
  indisponivel: "Indisponível no momento",
};

export default function BookCard({ book, emprestado, onEmprestar }) {
  // Desestruturação na leitura dos dados
  const { title, author, genre, pages, available } = book;

  // Estado local: só este card se importa com o andamento da própria consulta
  const [consulta, setConsulta] = useState("parada"); // parada | carregando | disponivel | indisponivel

  function consultar() {
    setConsulta("carregando");
    consultarDisponibilidade(book).then((estaDisponivel) => {
      setConsulta(estaDisponivel ? "disponivel" : "indisponivel");
      emit("activity", {
        mensagem: `Consulta concluída: ${title} (${estaDisponivel ? "disponível" : "indisponível"})`,
      });
    });
  }

  // Indisponível no catálogo ou já emprestado: botão desabilitado
  const rotuloEmprestar = !available ? "Indisponível" : emprestado ? "Emprestado" : "Emprestar";

  return (
    <Card className="group overflow-hidden transition-shadow hover:shadow-lg">
      {/* Placeholder da capa: inicial do título, cresce com o mouse no card (group-hover) */}
      <div
        className={cn(
          "flex h-28 items-center justify-center overflow-hidden",
          coresPorGenero[genre] ?? corPadrao
        )}
        aria-hidden="true"
      >
        <span className="font-serif text-5xl font-semibold transition-transform duration-300 group-hover:scale-125">
          {title.charAt(0)}
        </span>
      </div>

      <CardContent className="space-y-1">
        <h3 className="font-serif text-lg font-semibold leading-snug">{title}</h3>
        <p className="text-sm text-stone-600 dark:text-stone-300">{author}</p>
        <p className="text-sm text-stone-500 dark:text-stone-400">{`${genre}, ${pages} páginas`}</p>
      </CardContent>

      <CardFooter className="flex-col items-stretch gap-2">
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            disabled={!available || emprestado}
            onClick={() => onEmprestar(book)}
          >
            {rotuloEmprestar}
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={consulta === "carregando"}
            onClick={consultar}
          >
            Consultar disponibilidade
          </Button>
        </div>
        {/* aria-live avisa leitores de tela quando o resultado muda */}
        <p className="min-h-5 text-sm text-stone-600 dark:text-stone-300" aria-live="polite">
          {mensagensDaConsulta[consulta]}
        </p>
      </CardFooter>
    </Card>
  );
}
