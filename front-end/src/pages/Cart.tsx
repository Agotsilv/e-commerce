import { useEffect } from 'react'
import { useCart } from '../lib/cart';
import { Button } from '../components/Button';

export default function CartPage() {
 const { items, remove, clear, load, updateQuantity } = useCart();

 useEffect(() => {
  load();
 }, [load]);

 // TODO: load cart items from API and sync with local store when backend is ready
 const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

 return (
  <div className="container">
   <div className="page-header">
    <h1 className="title">Seu carrinho</h1>
   </div>
   {items.length === 0 ? (
    <div className="muted">Carrinho vazio.</div>
   ) : (
    <div style={{ display: 'grid', gap: 12 }}>
     {items.map((i) => (
      <div key={i.id} className="card" style={{ display: 'grid', gridTemplateColumns: '80px 1fr auto', gap: 12, alignItems: 'center' }}>
       <img className="thumb" style={{ height: 60 }} src={i.imageUrl || 'https://placehold.co/300x200'} alt={i.name} />
       <div>
        <div className="card-title">{i.name}</div>
        <div className="card-sub" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
         <span>Qtd:</span>
         <span className="muted" style={{ fontSize: 12 }}>({i.stock || 0} em estoque)</span>
         <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <Button
           variant="ghost"
           size="sm"
           onClick={() => updateQuantity(i.id, i.quantity - 1)}
           disabled={i.quantity <= 1}
           style={{ padding: '4px 8px', minWidth: '32px' }}
          >
           -
          </Button>
          <span style={{ minWidth: '20px', textAlign: 'center' }}>{i.quantity}</span>
          <Button
           variant="ghost"
           size="sm"
           onClick={async () => {
            try {
             await updateQuantity(i.id, i.quantity + 1);
            } catch (e: any) {
             alert(e.message || 'Erro ao atualizar quantidade');
            }
           }}
           disabled={i.quantity >= (i.stock || 0)}
           style={{ padding: '4px 8px', minWidth: '32px' }}
          >
           +
          </Button>
         </div>
        </div>
       </div>
       <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <div className="price">R$ {(i.price * i.quantity).toFixed(2)}</div>
        <Button variant="ghost" onClick={() => {
         remove(i.id)
        }}>Remover</Button>
       </div>
      </div>
     ))}
     <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div className="title">Total: R$ {total.toFixed(2)}</div>
      <Button variant="secondary" onClick={clear}>Limpar</Button>
     </div>
    </div>
   )}
  </div>
 );
}


