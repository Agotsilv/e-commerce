import { type FormEvent, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { useAuth } from '../lib/auth';
import { useCart } from '../lib/cart';

export default function Login() {
 const login = useAuth((s) => s.login);
 const pending = useCart((s) => s.pendingItem);
 const add = useCart((s) => s.add);
 const setPending = useCart((s) => s.setPending);
 const navigate = useNavigate();
 const location = useLocation();
 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');
 const [loading, setLoading] = useState(false);
 const [error, setError] = useState<string | null>(null);

 const onSubmit = async (e: FormEvent) => {
  e.preventDefault();
  setError(null);
  setLoading(true);
  try {
   await login(email, password);
   if (pending) {
    add(pending);
    setPending(null);
    navigate('/carrinho');
   } else {
    const from = (location.state as { from?: string } | null)?.from || '/';
    navigate(from);
   }
  } catch {
   setError('Falha no login');
  } finally {
   setLoading(false);
  }
 };

 return (
  <div className="container" style={{ maxWidth: 420 }}>
   <div className="page-header">
    <h1 className="title">Entrar</h1>
    <Link className="link" to="/">Voltar</Link>
   </div>
   <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12, }}>
    <Input type="email" label="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} required />
    <Input type="password" label="Senha" value={password} onChange={(e) => setPassword(e.target.value)} required />
    {error && <div className="error-text">{error}</div>}
    <Button type="submit" isLoading={loading} style={{ width: '100%', marginLeft: 10 }}>Entrar</Button>
    <div className="muted" style={{ fontSize: 14 }}>
     Não tem conta? <Link className="link" to="/cadastro">Cadastre-se</Link>
    </div>
   </form>
  </div>
 );
}


