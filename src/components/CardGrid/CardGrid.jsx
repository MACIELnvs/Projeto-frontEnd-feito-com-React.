import CardItem from '../CardItem/CardItem.jsx'
import styles from './CardGrid.module.css'

export default function CardGrid({ title, cartas }) {
  return (
    <section className={styles.games}>
      <h2>{title}</h2>
      <div className={styles.grid}>
        {cartas.map((carta) => <CardItem key={carta.id} carta={carta} />)}
      </div>
    </section>
  )
}
