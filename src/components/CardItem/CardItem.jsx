import { Link } from 'react-router-dom'
import styles from './CardItem.module.css'

export default function CardItem({ carta, editable = false, onClick }) {
  const info = carta.categoria === 'Monstro'
    ? `ATK: ${carta.ataque ?? 0} / DEF: ${carta.defesa ?? 0}`
    : carta.categoria

  const content = (
    <>
      <div className={styles.imageBox}>
        <img src={carta.img} alt={carta.nome} />
      </div>
      <div className={styles.info}>
        <h3>{carta.nome}</h3>
        <p>{info}</p>
      </div>
    </>
  )

  if (editable) {
    return <button className={styles.cardButton} onClick={onClick}>{content}</button>
  }

  return <Link to={`/detalhes/${carta.id}`} className={styles.card}>{content}</Link>
}
