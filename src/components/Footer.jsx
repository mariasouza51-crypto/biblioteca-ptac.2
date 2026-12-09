export default function Footer() {
  return (
    <footer className="mt-8 border-t border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
      {/* Empilha no celular (flex-col) e fica em linha a partir de sm */}
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-sm text-stone-600 sm:flex-row sm:justify-between dark:text-stone-300">
        <div>
          <p className="font-medium text-stone-900 dark:text-stone-100">Horário de funcionamento</p>
          <p>Segunda a sexta, das 8h às 20h</p>
          <p>Sábado, das 9h às 13h</p>
        </div>
        <nav aria-label="Links do rodapé" className="flex gap-4 sm:items-end">
          <a href="#" className="underline-offset-4 hover:underline focus:underline focus:outline-none">Regulamento</a>
          <a href="#" className="underline-offset-4 hover:underline focus:underline focus:outline-none">Contato</a>
          <a href="#" className="underline-offset-4 hover:underline focus:underline focus:outline-none">Sobre</a>
        </nav>
      </div>
    </footer>
  );
}
