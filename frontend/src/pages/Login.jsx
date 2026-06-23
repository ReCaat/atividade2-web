import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login({ setIsAuthenticated }) {
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');
const navigate = useNavigate();

const handleLogin = (e) => {
    e.preventDefault();
    
    if (username === 'merigold' && password === '123') {
    setIsAuthenticated(true);
    localStorage.setItem('isAdmin', 'true');
    navigate('/admin');
    } else {
    setError('Usuário ou senha incorretos!');
    }
};

return (
    <div className="login-container">
    <form onSubmit={handleLogin} className="login-form">
        <h2>Área Restrita - Merigold</h2>
        
        {error && <p className="login-error">{error}</p>}
        
        <div className="input-group">
        <label>Usuário</label>
        <input 
            type="text" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            required 
        />
        </div>

        <div className="input-group">
        <label>Senha</label>
        <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
        />
        </div>

        <button type="submit" className="login-btn">Entrar</button>
        <button type="button" className="back-btn" onClick={() => navigate('/')}>
            Voltar para a Loja
        </button>
    </form>
    </div>
);
}

export default Login;