export default function Home() {
  return (
    <main>
      <h1>ts-web-next</h1>
      <p>
        Modelo de aplicação Next.js construída com Módulos profundos. O Módulo
        de exemplo é <code>Invite</code>: um convite de uso único, com validade.
      </p>

      <h2>Como ver funcionando</h2>
      <ol>
        <li>
          Emita um convite:
          <pre>
            <code>
              {`curl -X POST http://localhost:3000/api/invites \\
  -H 'content-type: application/json' \\
  -H 'x-actor: ana@exemplo.br' \\
  -d '{"recipient":"bruno@exemplo.br"}'`}
            </code>
          </pre>
        </li>
        <li>
          Abra <code>/invite/&lt;token&gt;</code> e resgate como{" "}
          <code>bruno@exemplo.br</code>.
        </li>
      </ol>

      <p className="muted">
        O estado vive na memória do processo. <code>next dev</code> apaga tudo a
        cada recarga.
      </p>
    </main>
  );
}
