import Header from '../../components/Header/Header.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import styles from './Sobre.module.css'

export default function Sobre() {
  return (
    <>
      <Header />
      <main className="page">
        <section className={styles.container}>
          <div className={styles.card}>
            <h2>Sobre o Projeto EXODIA</h2>
            <p>
              O projeto apresenta uma base de cartas Yu-Gi-Oh construída em React com Vite.
              Os dados são carregados de um arquivo JSON local e exibidos em componentes reutilizáveis.
            </p>
            <h3>Recursos utilizados</h3>
            <div className={styles.grid}>
              <article><h4>React</h4><p>Componentização das telas e elementos.</p></article>
              <article><h4>Vite</h4><p>Ambiente moderno para desenvolvimento front-end.</p></article>
              <article><h4>CSS Modules</h4><p>Estilos isolados por componente.</p></article>
              <article><h4>BrowserRouter</h4><p>Rotas para Home, Cards, Categorias, Detalhes e CRUD.</p></article>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
