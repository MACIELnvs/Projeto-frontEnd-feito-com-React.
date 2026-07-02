import { Link } from 'react-router-dom'
import Header from '../../components/Header/Header.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import Hero from '../../components/Hero/Hero.jsx'
import CardGrid from '../../components/CardGrid/CardGrid.jsx'
import dados from '../../cartas.json'
import styles from './Cards.module.css'

export default function Cards() {
  const categorias = ['Monstro', 'Armadilha', 'Feitiço']
  const destaque = dados.cartas.slice(0, 3)

  return (
    <>
      <Header />
      <main className="page">
        <Hero
          title="Base com o Yu-Gi-Oh"
          text="Descubra cartas com detalhes incríveis, atributos poderosos, novos decks e coleções especiais."
          buttonText="Explorar Loja"
        />

        <section className={styles.categorias}>
          <h2>Navegar por Categoria</h2>
          <div className={styles.gridCategorias}>
            {categorias.map((categoria) => (
              <Link key={categoria} to={`/categoria/${categoria}`} className={styles.categoriaCard}>
                {categoria}
              </Link>
            ))}
          </div>
        </section>

        <CardGrid title="Cards Lendários em Destaque" cartas={destaque} />
        <CardGrid title="Todas as Cartas" cartas={dados.cartas} />
      </main>
      <Footer />
    </>
  )
}
