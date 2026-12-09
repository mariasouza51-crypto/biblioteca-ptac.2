import { useState } from "react";
import { GENERO_TODOS } from "@/data/books";
import { emit } from "@/lib/eventBus";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import BookGrid from "@/components/BookGrid";
import LoanPanel from "@/components/LoanPanel";
import ReservationForm from "@/components/ReservationForm";
import ActivityPanel from "@/components/ActivityPanel";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

export default function App() {
  // Estado elevado (lifting state up): fica aqui porque vários filhos precisam dele
  const [generoAtivo, setGeneroAtivo] = useState(GENERO_TODOS);
  // Guarda só os ids dos livros emprestados; o total e a lista são derivados disso
  const [emprestimos, setEmprestimos] = useState([]);
  const [theme, setTheme] = useState("light");
  const [isActivityOpen, setIsActivityOpen] = useState(true);

  function selecionarGenero(genero) {
    if (genero === generoAtivo) return;
    setGeneroAtivo(genero);
    emit("activity", { mensagem: `Filtro aplicado: ${genero}` });
  }

  function emprestar(livro) {
    // Livro indisponível ou já emprestado: nada muda (sem duplicar)
    if (!livro.available || emprestimos.includes(livro.id)) return;
    // Atualização imutável e funcional: cria um array novo a partir do anterior
    setEmprestimos((atual) => [...atual, livro.id]);
    emit("activity", { mensagem: `Gibi emprestado: ${livro.title}` });
  }

  function devolver(livro) {
    setEmprestimos((atual) => atual.filter((id) => id !== livro.id));
    emit("activity", { mensagem: `Gibi devolvido: ${livro.title}` });
  }

  function alternarTema() {
    setTheme((atual) => (atual === "light" ? "dark" : "light"));
  }

  return (
    // A classe "dark" fica neste elemento raiz: as variantes dark: valem para todos os descendentes
    <div className={theme === "dark" ? "dark" : ""}>
      <div className="min-h-screen bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
        <Header
          totalEmprestimos={emprestimos.length}
          theme={theme}
          onToggleTheme={alternarTema}
        />

        <main className="mx-auto max-w-6xl space-y-8 px-4 py-6">
          <section aria-labelledby="catalogo-titulo" className="space-y-4">
            <h2 id="catalogo-titulo" className="font-serif text-2xl font-semibold">
              Catálogo
            </h2>
            <FilterBar generoAtivo={generoAtivo} onSelecionar={selecionarGenero} />
            <BookGrid
              generoAtivo={generoAtivo}
              emprestimos={emprestimos}
              onEmprestar={emprestar}
            />
          </section>

          <section className="space-y-3">
            <div className="flex justify-end">
              <Button
                variant="secondary"
                size="sm"
                aria-expanded={isActivityOpen}
                onClick={() => setIsActivityOpen((aberto) => !aberto)}
              >
                {isActivityOpen ? "Ocultar atividade" : "Mostrar atividade"}
              </Button>
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <LoanPanel emprestimos={emprestimos} onDevolver={devolver} />
              <ReservationForm />
              {/* Ao ocultar, o painel é desmontado: o cleanup do useEffect cancela a inscrição */}
              {isActivityOpen && <ActivityPanel />}
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}
