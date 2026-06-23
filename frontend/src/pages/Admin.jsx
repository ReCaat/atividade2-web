import { useState, useEffect } from 'react';
import CardPocao from '../components/CardPocao';
import './Admin.css'

function Admin({ onLogout }) {
    const [potions, setPotions] = useState([]);
    const [form, setForm] = useState({ name: '', descript: '', img: '', price: '' });

    const fetchPotions = () => {
        fetch('http://localhost:3000/potions')
        .then(res => res.json())
        .then(data => setPotions(data));
    };

    useEffect(() => {
        fetchPotions();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await fetch('http://localhost:3000/potions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, price: parseFloat(form.price) })
        });
        setForm({ name: '', descript: '', img: '', price: '' });
        fetchPotions();
    };

    const handleRemove = async (id) => {
        await fetch(`http://localhost:3000/potions/${id}`, { method: 'DELETE' });
        fetchPotions();
    };

    return (
        <div className="adm-pages">
            <div className='adm-exit'>
                <h2>Painel de Administração</h2> 
                <button onClick={onLogout} className='adm-exit-btn'> Sair </button>
            </div>
 
            
            <form onSubmit={handleSubmit} className='adm-form'>
                <h3>Cadastrar Nova Poção</h3>
                <input name="name" value={form.name} onChange={handleChange} placeholder="Nome da Poção" required className='adm-form-field' />
                <input name="img" value={form.img} onChange={handleChange} placeholder="URL da Imagem" required className='adm-form-field' />
                <textarea name="descript" value={form.descript} onChange={handleChange} placeholder="Descrição" required className='adm-form-field' />
                <input name="price" type="number" step="0.01" value={form.price} onChange={handleChange} placeholder="Preço" required className='adm-form-field' />
                <button type="submit" className='adm-form-btn'>Cadastrar</button>
            </form>

            <main className='loja-conteudo'>
                <h2 className='loja-titulo'>Produtos Cadastrados</h2>
                <div className='loja-prateleira'>
                {potions.map(potion => (
                    <CardPocao key={potion.id} potion={potion} onRemove={handleRemove} isAdmin={true} />
                ))}
                </div>
            </main>

        </div>
    );
}

export default Admin;