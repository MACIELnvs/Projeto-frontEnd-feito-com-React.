import Header from '../../components/Header/Header.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import Hero from '../../components/Hero/Hero.jsx'
import CardGrid from '../../components/CardGrid/CardGrid.jsx'
import dados from '../../cartas.json'

export default function Home() {
  const cartasAleatorias = [...dados.cartas].sort(() => Math.random() - 0.5).slice(0, 12)

  return (
    <>
      <Header />
      <main className="page">
        <Hero
          title="Banco de Dados Yu-Gi-Oh"
          text="Descubra informações detalhadas sobre monstros, feitiços e armadilhas!"
        />
        <CardGrid title="Cartas Yu-Gi-Oh" cartas={cartasAleatorias} />
      </main>
      <Footer />
    </>
  )
}
