import { useEffect, useRef, useState } from "react";
import { subscribe } from "@/lib/eventBus";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const LIMITE_DE_ATIVIDADES = 5;

export default function ActivityPanel() {
  const [atividades, setAtividades] = useState([]); // começa vazio
  const proximoId = useRef(0); // gera uma key única para cada atividade

  useEffect(() => {
    // Inscrição no event bus: sem props, quem emite não conhece este painel
    const cancelar = subscribe("activity", ({ mensagem }) => {
      proximoId.current += 1;
      const nova = {
        id: proximoId.current,
        mensagem,
        hora: new Date().toLocaleTimeString("pt-BR"),
      };
      // Mais recente primeiro, no máximo 5 itens
      setAtividades((atual) => [nova, ...atual].slice(0, LIMITE_DE_ATIVIDADES));
    });

    // Cleanup: roda quando o painel é desmontado e remove a inscrição (nada de evento duplicado)
    return cancelar;
  }, []); // [] = inscreve uma vez, quando o painel aparece

  return (
    <Card>
      <CardHeader>
        <CardTitle>Atividade recente</CardTitle>
      </CardHeader>
      <CardContent>
        {atividades.length === 0 ? (
          <p className="text-sm text-stone-500 dark:text-stone-400">
            Nenhuma atividade ainda. Empreste um livro ou aplique um filtro.
          </p>
        ) : (
          <ul className="space-y-2">
            {atividades.map((atividade) => (
              <li key={atividade.id} className="text-sm">
                <span className="mr-2 text-stone-500 dark:text-stone-400">{atividade.hora}</span>
                {atividade.mensagem}
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
