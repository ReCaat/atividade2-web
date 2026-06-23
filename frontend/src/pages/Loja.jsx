import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CardPocao from '../components/CardPocao';
import './Loja.css'

function Loja() {
  const [potions, setPotions] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3000/potions')
        .then(res => res.json())
        .then(data => setPotions(data))
        .catch(err => console.error("Erro ao buscar poções", err));
    }, []);

  return (
    <div>
        <header className='loja-header'>
            <h1>Poções e Soluções</h1>
            <p>A melhor loja do Beco da Última Saída, agora online!</p> 
        </header>

        <section className='loja-info'>
            <h2>Nossa História</h2>
            <p>Criada em 1867 por Innabelle Merigold, fornecemos as melhores soluções mágicas.</p>
        </section>

        <main className='loja-conteudo'>
            <h2 className='loja-titulo'>Produtos Disponíveis</h2>
            <div className='loja-prateleira'>
            {potions.map(potion => (
                <CardPocao key={potion.id} potion={potion} isAdmin={false} />
            ))}
            </div>
        </main>

        <footer className='loja-footer'>
            <p>Contato: merigold@pocoesesolucoes.com | Beco da Última Saída </p>
            <Link to="/login" className='loja-footer-link'>
                Área Administrativa
            </Link>
        </footer>
    </div>
  );
}

export default Loja;