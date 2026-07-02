import { useState } from 'react'
import Header from '../../components/Header/Header.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import CardItem from '../../components/CardItem/CardItem.jsx'
import dados from '../../cartas.json'
import styles from './Monstros.module.css'

const monstrosIniciais = dados.cartas.filter((carta) => carta.categoria === 'Monstro')

export default function Monstros() {
  const [cartas, setCartas] = useState(monstrosIniciais)
  const [indiceEdicao, setIndiceEdicao] = useState(null)
  const [form, setForm] = useState({ nome: '', ataque: '', defesa: '', img: '' })

  function alterarCampo(event) {
    const { name, value } = event.target
    setForm((atual) => ({ ...atual, [name]: value }))
  }

  function limparFormulario() {
    setForm({ nome: '', ataque: '', defesa: '', img: '' })
    setIndiceEdicao(null)
  }

  function salvarMonstro(event) {
    event.preventDefault()

    if (!form.nome || !form.img) return

    const novoMonstro = {
      id: indiceEdicao === null ? Date.now() : cartas[indiceEdicao].id,
      categoria: 'Monstro',
      nome: form.nome,
      ataque: Number(form.ataque),
      defesa: Number(form.defesa),
      img: form.img,
      descricao: 'Carta cadastrada manualmente no CRUD de monstros.',
      nivel: null,
      raca: 'Personalizado',
      tipoFeitico: null,
      tipoArmadilha: null,
      colecoes: []
    }

    if (indiceEdicao === null) {
      setCartas((atual) => [...atual, novoMonstro])
    } else {
      setCartas((atual) => atual.map((carta, index) => index === indiceEdicao ? novoMonstro : carta))
    }

    limparFormulario()
  }

  function editarMonstro(carta, index) {
    setIndiceEdicao(index)
    setForm({ nome: carta.nome, ataque: carta.ataque ?? '', defesa: carta.defesa ?? '', img: carta.img })
  }

  function excluirMonstro() {
    if (indiceEdicao === null) return
    setCartas((atual) => atual.filter((_, index) => index !== indiceEdicao))
    limparFormulario()
  }

  return (
    <>
      <Header />
      <main className="page">
        <section className={styles.crud}>
          <h1>CRUD de Monstros</h1>

          <form className={styles.form} onSubmit={salvarMonstro}>
            <input name="nome" placeholder="Nome" value={form.nome} onChange={alterarCampo} />
            <input name="ataque" type="number" placeholder="ATK" value={form.ataque} onChange={alterarCampo} />
            <input name="defesa" type="number" placeholder="DEF" value={form.defesa} onChange={alterarCampo} />
            <input name="img" placeholder="URL da imagem" value={form.img} onChange={alterarCampo} />
            <div className={styles.buttons}>
              <button type="submit">{indiceEdicao === null ? 'Cadastrar' : 'Atualizar'}</button>
              {indiceEdicao !== null && <button type="button" className={styles.delete} onClick={excluirMonstro}>Excluir</button>}
              {indiceEdicao !== null && <button type="button" onClick={limparFormulario}>Cancelar</button>}
            </div>
          </form>

          <div className={styles.grid}>
            {cartas.map((carta, index) => (
              <CardItem key={carta.id} carta={carta} editable onClick={() => editarMonstro(carta, index)} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
