import { Button } from './Button';
import type { Product } from '../types';


type Props = {
 product: Product;
 onAddToCart?: (product: Product) => void;
};

export function ProductCard({ product, onAddToCart }: Props) {
 const isOutOfStock = (product.stock || 0) <= 0;

 return (
  <div className="card flex flex-col" style={{ gap: 8 }}>
   <img
    src={product.imageUrl || 'https://placehold.co/300x200'}
    alt={product.name}
    className="thumb"
   />
   <div className="card-title">{product.name}</div>
   <div className="card-sub">{product.code}</div>
   <div className="price">R$ {product.price.toFixed(2)}</div>
   <div className="muted" style={{ fontSize: 12 }}>
    {isOutOfStock ? 'Fora de estoque' : `${product.stock || 0} em estoque`}
   </div>
   <div>
    <Button
     style={{ width: '100%', marginTop: 6 }}
     onClick={() => onAddToCart?.(product)}
     disabled={isOutOfStock}
    >
     {isOutOfStock ? 'Fora de estoque' : 'Adicionar'}
    </Button>
   </div>
  </div>
 );
}


