import { useParams } from 'react-router-dom'
import Header from '../../components/Header/Header.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import CardGrid from '../../components/CardGrid/CardGrid.jsx'
import dados from '../../cartas.json'

export default function Category() {
  const { categoria } = useParams()
  const cartasFiltradas = dados.cartas.filter((carta) => carta.categoria === categoria)

  return (
    <>
      <Header />
      <main className="page">
        <CardGrid title={`Categoria: ${categoria}`} cartas={cartasFiltradas} />
      </main>
      <Footer />
    </>
  )
}
