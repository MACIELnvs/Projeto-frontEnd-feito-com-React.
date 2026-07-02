import { Link, useParams } from 'react-router-dom'
import Header from '../../components/Header/Header.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import dados from '../../cartas.json'
import styles from './Details.module.css'

export default function Details() {
  const { id } = useParams()
  const carta = dados.cartas.find((item) => String(item.id) === String(id))

  if (!carta) {
    return (
      <>
        <Header />
        <main className="page">
          <section className={styles.details}><h1>Carta não encontrada</h1></section>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="page">
        <section className={styles.details}>
          <div className={styles.content}>
            <div className={styles.info}>
              <span>{carta.categoria}</span>
              <h1>{carta.nome}</h1>
              <p>{carta.descricao}</p>
              <div className={styles.meta}>
                {carta.ataque !== null && <strong>ATK: {carta.ataque}</strong>}
                {carta.defesa !== null && <strong>DEF: {carta.defesa}</strong>}
                {carta.nivel && <strong>Nível: {carta.nivel}</strong>}
                {carta.raca && <strong>Raça: {carta.raca}</strong>}
              </div>
              <Link to="/cards" className={styles.back}>Voltar para cards</Link>
            </div>
            <div className={styles.imageBox}>
              <img src={carta.img} alt={carta.nome} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
