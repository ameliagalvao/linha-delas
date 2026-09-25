import './App.css'

function App() {
  return (
    <main className="app-shell">
      <section className="welcome-card" aria-labelledby="page-title">
        <p className="brand">Miigu by Mia apresenta</p>

        <h1 id="page-title">Linha Delas</h1>

        <p className="subtitle">
          Tecnologia para valorizar o trabalho de mulheres artesãs.
        </p>

        <div className="information">
          <h2>Vamos começar pela sua receita</h2>

          <p>
            O primeiro módulo ajudará a identificar e contar os pontos de uma
            receita de amigurumi em PDF.
          </p>
        </div>

        <button type="button" disabled>
          Enviar receita em PDF
        </button>

        <p className="helper-text">
          A leitura de arquivos será implementada nas próximas etapas.
        </p>
      </section>
    </main>
  )
}

export default App