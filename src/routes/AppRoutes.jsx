import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home/Home.jsx'
import Cards from '../pages/Cards/Cards.jsx'
import Category from '../pages/Category/Category.jsx'
import Details from '../pages/Details/Details.jsx'
import Monstros from '../pages/Monstros/Monstros.jsx'
import Sobre from '../pages/Sobre/Sobre.jsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cards" element={<Cards />} />
      <Route path="/categoria/:categoria" element={<Category />} />
      <Route path="/detalhes/:id" element={<Details />} />
      <Route path="/monstros" element={<Monstros />} />
      <Route path="/sobre" element={<Sobre />} />
    </Routes>
  )
}
