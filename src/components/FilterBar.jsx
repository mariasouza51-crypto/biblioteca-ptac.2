import { genres, GENERO_TODOS } from "@/data/books";
import { Button } from "@/components/ui/button";

// Não guarda estado: o gênero ativo e a função de troca chegam por props
export default function FilterBar({ generoAtivo, onSelecionar }) {
  const opcoes = [GENERO_TODOS, ...genres];

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por gênero">
      {opcoes.map((genero) => {
        const ativo = genero === generoAtivo;
        return (
          <Button
            key={genero}
            size="sm"
            variant={ativo ? "default" : "outline"}
            aria-pressed={ativo}
            onClick={() => onSelecionar(genero)}
          >
            {genero}
          </Button>
        );
      })}
    </div>
  );
}
