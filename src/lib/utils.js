import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Junta classes condicionais (clsx) e resolve conflitos do Tailwind (twMerge).
 * Ex.: cn("p-2", ativo && "p-4") => "p-4"
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
