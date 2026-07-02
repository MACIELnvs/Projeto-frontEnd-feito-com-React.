import { NavLink } from 'react-router-dom'
import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <NavLink to="/" className={styles.logo}>EXODIA</NavLink>
      <nav className={styles.nav}>
        <NavLink to="/cards">Cards</NavLink>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/monstros">Monstros</NavLink>
        <NavLink to="/sobre">Sobre</NavLink>
      </nav>
    </header>
  )
}
