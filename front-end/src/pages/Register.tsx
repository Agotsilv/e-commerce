import { type FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { useAuth } from '../lib/auth';

export default function RegisterPage() {
 const [name, setName] = useState('');
 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');
 const [loading, setLoading] = useState(false);
 const [error, setError] = useState<string | null>(null);
 const register = useAuth((s) => s.register);
 const navigate = useNavigate();

 const onSubmit = async (e: FormEvent) => {
  e.preventDefault();
  setError(null);
  setLoading(true);
  try {
   await register(name, email, password);
   navigate('/produtos');
  } catch {
   setError('Falha no cadastro');
  } finally {
   setLoading(false);
  }
 };

 return (
  <div className="container" style={{ maxWidth: 480 }}>
   <div className="page-header">
    <h1 className="title">Cadastro</h1>
    <Link className="link" to="/login">Já tenho conta</Link>
   </div>
   <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
    <Input label="Nome" value={name} onChange={(e) => setName(e.target.value)} required />
    <Input type="email" label="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} required />
    <Input type="password" label="Senha" value={password} onChange={(e) => setPassword(e.target.value)} required />
    {error && <div className="error-text">{error}</div>}
    <Button type="submit" isLoading={loading} style={{ width: '100%', marginLeft: 10 }}>Criar conta</Button>
   </form>
  </div>
 );
}


