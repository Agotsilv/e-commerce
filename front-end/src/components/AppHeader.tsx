import { Link } from 'react-router-dom';
import { useCart } from '../lib/cart';
import { useAuth } from '../lib/auth';

export function AppHeader() {
 const items = useCart((s) => s.items);
 const user = useAuth((s) => s.user);

 const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);

 return (
  <header style={{
   position: 'sticky', top: 0, zIndex: 10,
   backdropFilter: 'saturate(180%) blur(8px)',
   background: 'rgba(10, 15, 29, 0.6)',
   borderBottom: '1px solid rgba(255,255,255,0.08)'
  }}>
   <div className="container" style={{ paddingTop: 12, paddingBottom: 12 }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
     <Link to="/" className="title" style={{ textDecoration: 'none', color: 'inherit' }}>eShop</Link>
     <nav style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Link to="/produtos" className="link">Produtos</Link>
      {user && (
       <Link to="/carrinho" className="cart-link" aria-label={`Carrinho com ${totalQty} itens`}>
        <span className="cart-icon">
         <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 5h2l1.6 8.4c.1.5.6.9 1.1.9h8.9c.5 0 .9-.3 1-.8l1.3-6.1H7.1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9" cy="20" r="1" fill="white" />
          <circle cx="17" cy="20" r="1" fill="white" />
         </svg>
         {totalQty > 0 && <span className="cart-badge">{totalQty}</span>}
        </span>
        <span className="cart-text">Carrinho</span>
       </Link>
      )}
      {user ? (
       <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span className="muted" style={{ fontSize: 14 }}>{user.email}</span>
        <button className="btn btn-ghost" onClick={() => useAuth.getState().logout()}>Sair</button>
       </div>
      ) : (
       <Link to="/login" className="btn btn-secondary">Entrar</Link>
      )}
     </nav>
    </div>
   </div>
  </header>
 );
}


