import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { isValidEmail } from "@/lib/validators";
import { emit } from "@/lib/eventBus";

export default function ReservationForm() {
  // Input controlado: o valor vive no estado, não no DOM
  const [email, setEmail] = useState("");
  const [erro, setErro] = useState("");
  const [confirmacao, setConfirmacao] = useState("");

  function aoDigitar(event) {
    setEmail(event.target.value);
    // O erro some assim que a pessoa começa a corrigir
    if (erro) setErro("");
    if (confirmacao) setConfirmacao("");
  }

  function aoEnviar(event) {
    event.preventDefault(); // sem isto a página recarrega e o estado se perde

    const emailLimpo = email.trim(); // espaços sozinhos contam como vazio

    if (!emailLimpo) {
      setErro("Digite seu e-mail para continuar.");
      return;
    }
    if (!isValidEmail(emailLimpo)) {
      setErro("Digite um e-mail válido, como nome@exemplo.com.");
      return;
    }

    setErro("");
    setConfirmacao(`Reserva registrada para ${emailLimpo}.`);
    setEmail("");
    emit("activity", { mensagem: `Reserva enviada: ${emailLimpo}` });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reservar por e-mail</CardTitle>
        <CardDescription>Deixe seu e-mail para entrar na fila de reservas.</CardDescription>
      </CardHeader>
      <CardContent>
        {/* noValidate: a validação é a nossa, não a do navegador */}
        <form onSubmit={aoEnviar} noValidate className="space-y-3">
          <div className="space-y-1.5">
            <label htmlFor="email-reserva" className="text-sm font-medium">
              E-mail
            </label>
            <Input
              id="email-reserva"
              type="email"
              value={email}
              onChange={aoDigitar}
              placeholder="nome@exemplo.com"
              aria-invalid={erro ? "true" : "false"}
              aria-describedby={erro ? "email-reserva-erro" : undefined}
            />
            {erro && (
              <p id="email-reserva-erro" role="alert" className="text-sm text-red-600 dark:text-red-400">
                {erro}
              </p>
            )}
          </div>
          <Button type="submit">Reservar</Button>
          {confirmacao && (
            <p role="status" className="text-sm text-emerald-700 dark:text-emerald-400">
              {confirmacao}
            </p>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
