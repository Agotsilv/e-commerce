import { Link } from 'react-router-dom';
import { useAuth } from '../lib/auth';

export default function LandingPage() {
 const user = useAuth((s) => s.user);



 return (
  <div style={containerStyle}>
   <main style={heroStyle}>
    <h1 style={titleStyle}>Compre fácil, receba rápido.</h1>
    <p style={subtitleStyle}>Uma experiência simples e moderna para suas compras online.</p>
    <div style={ctaRowStyle}>
     <Link to="/produtos" style={ctaPrimaryStyle}>Explorar produtos</Link>

     {!user ? <Link to="/login" style={ctaSecondaryStyle}>Entrar</Link> : null}
    </div>
   </main>

   <footer style={footerStyle}>
    <span>© {new Date().getFullYear()} eShop</span>
   </footer>
  </div>
 );
}

const containerStyle: React.CSSProperties = {
 minHeight: '100vh',
 display: 'grid',
 gridTemplateRows: '1fr auto',
 background: 'linear-gradient(180deg, #0f172a 0%, #111827 100%)',
 color: 'white',
};

const heroStyle: React.CSSProperties = {
 display: 'grid',
 placeItems: 'center',
 textAlign: 'center',
 padding: '56px 20px',
};

const titleStyle: React.CSSProperties = {
 fontSize: 'clamp(28px, 6vw, 48px)',
 margin: 0,
 lineHeight: 1.1,
 letterSpacing: '-0.02em'
};

const subtitleStyle: React.CSSProperties = {
 marginTop: 12,
 color: 'rgba(255,255,255,0.75)'
};

const ctaRowStyle: React.CSSProperties = {
 display: 'flex',
 gap: 12,
 justifyContent: 'center',
 marginTop: 24,
 flexWrap: 'wrap'
};

const ctaPrimaryStyle: React.CSSProperties = {
 padding: '12px 16px',
 borderRadius: 10,
 backgroundColor: '#6366f1',
 color: 'white',
 textDecoration: 'none',
 fontWeight: 600,
 boxShadow: '0 8px 24px rgba(99,102,241,0.35)'
};

const ctaSecondaryStyle: React.CSSProperties = {
 padding: '12px 16px',
 borderRadius: 10,
 backgroundColor: 'rgba(255,255,255,0.12)',
 color: 'white',
 textDecoration: 'none',
 fontWeight: 600,
 border: '1px solid rgba(255,255,255,0.15)'
};

const footerStyle: React.CSSProperties = {
 padding: '16px 20px',
 color: 'rgba(255,255,255,0.6)',
 fontSize: 13,
 borderTop: '1px solid rgba(255,255,255,0.08)'
};


