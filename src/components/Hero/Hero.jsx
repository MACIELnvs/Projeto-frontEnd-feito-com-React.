import styles from './Hero.module.css'

export default function Hero({ title, text, buttonText = 'Explorar Grimório' }) {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1>{title}</h1>
        <p>{text}</p>
        <button className="cta">{buttonText}</button>
      </div>
    </section>
  )
}
