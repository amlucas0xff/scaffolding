import { redeemInvite } from "./actions";

/**
 * The UI renders an outcome. It never decides one.
 *
 * Every string below maps one outcome the Invite Module can return. Adding a
 * message here is a presentation change; adding an outcome is a contract
 * change.
 */
const messages: Record<string, string> = {
  redeemed: "Convite resgatado.",
  unknown: "Convite não encontrado.",
  revoked: "Este convite foi revogado.",
  expired: "Este convite venceu.",
  already_redeemed: "Este convite já foi resgatado por outra pessoa.",
  wrong_recipient: "Este convite não é para você.",
};

export default async function InvitePage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ outcome?: string }>;
}) {
  const { token } = await params;
  const { outcome } = await searchParams;
  const message = outcome === undefined ? undefined : messages[outcome];

  return (
    <main>
      <h1>Convite</h1>

      {message !== undefined && (
        <p role="status">
          <strong>{message}</strong>
        </p>
      )}

      <form action={redeemInvite.bind(null, token)}>
        <label>
          Seu e-mail
          <input
            type="email"
            name="actor"
            required
            autoComplete="email"
            placeholder="voce@exemplo.br"
          />
        </label>
        <button type="submit">Resgatar</button>
      </form>

      <p className="muted">
        O convite vale uma vez só. Tentar de novo, sendo a mesma pessoa, devolve
        o mesmo resultado.
      </p>
    </main>
  );
}
