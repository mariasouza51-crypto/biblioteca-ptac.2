import { Button } from "@/components/ui/button";

export default function Header({ totalEmprestimos, theme, onToggleTheme }) {
  const isDark = theme === "dark";

  return (
    <header className="border-b border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <div className="flex items-baseline gap-3">
          <h1 className="font-serif text-xl font-semibold">Biblioteca Ipê</h1>
          {/* Texto de apoio: some no celular, aparece a partir de sm */}
          <span className="hidden text-sm text-stone-500 sm:inline dark:text-stone-400">
            Catálogo digital de livros
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Template string: o total vem do estado dos empréstimos, sem segundo contador */}
          <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-900 dark:bg-amber-900/40 dark:text-amber-100">
            {`Empréstimos (${totalEmprestimos})`}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={onToggleTheme}
            aria-label={isDark ? "Mudar para o tema claro" : "Mudar para o tema escuro"}
          >
            {isDark ? "Tema claro" : "Tema escuro"}
          </Button>
        </div>
      </div>
    </header>
  );
}
