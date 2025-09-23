import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SearchInput } from '../components/SearchInput';
import { ProductCard } from '../components/ProductCard';
import type { Product } from '../types';
import { useAuth } from '../lib/auth';
import { useCart } from '../lib/cart';
import { apiGetProducts, apiSearchProducts } from '../lib/api';
import { Button } from '../components/Button';

export default function Home() {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const user = useAuth((s) => s.user);
  const setPending = useCart((s) => s.setPending);
  const addToCart = useCart((s) => s.add);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      try {
        const data = await apiGetProducts(currentPage, 8);
        setProducts(data.items);
        setTotalPages(Math.ceil(data.total / 8));
      } catch (error) {
        console.error('Error loading products:', error);
        setProducts([]);
        setTotalPages(1);
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [currentPage]);

  // debounced search
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        const term = query.trim();
        if (term.length < 2) {
          // Reset to page 1 when clearing search
          setCurrentPage(1);
          const data = await apiGetProducts(1, 8);
          setProducts(data.items);
          setTotalPages(Math.ceil(data.total / 8));
        } else {
          // For search, show all results without pagination
          const results = await apiSearchProducts(term);
          setProducts(results);
          setTotalPages(1);
        }
      } catch {
        // keep previous products on error
      } finally {
        setIsLoading(false);
      }
    }, 300);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const filtered = products;

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="title">Produtos</h1>
      </div>
      <div style={{ marginBottom: 16, maxWidth: 320 }}>
        <SearchInput placeholder="Buscar por nome ou código" value={query} onChange={setQuery} />
      </div>
      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '40px 0' }}>
          <div className="muted">Carregando produtos...</div>
        </div>
      ) : (
        <>
          <div className="grid grid-3">
            {filtered?.map((p) => (
              <ProductCard key={p.id} product={p} onAddToCart={async (prod) => {
                if (!user) {
                  setPending(prod);
                  navigate('/login');
                  return;
                }
                try {
                  addToCart(prod);
                } catch (e: any) {
                  alert(e.message || 'Erro ao adicionar ao carrinho');
                }
              }} />
            ))}
          </div>

          {/* Pagination controls - only show when not searching */}
          {query.trim().length < 2 && totalPages > 1 && (
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 8,
              marginTop: 32,
              flexWrap: 'wrap'
            }}>
              <Button
                variant="ghost"
                onClick={() => setCurrentPage(1)}
                disabled={currentPage === 1}
              >
                «
              </Button>
              <Button
                variant="ghost"
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
              >
                ‹
              </Button>

              {/* Page numbers */}
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }

                return (
                  <Button
                    key={pageNum}
                    variant={currentPage === pageNum ? "secondary" : "ghost"}
                    onClick={() => setCurrentPage(pageNum)}
                    style={{ minWidth: '40px' }}
                  >
                    {pageNum}
                  </Button>
                );
              })}

              <Button
                variant="ghost"
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                ›
              </Button>
              <Button
                variant="ghost"
                onClick={() => setCurrentPage(totalPages)}
                disabled={currentPage === totalPages}
              >
                »
              </Button>
            </div>
          )}

          {/* Page info */}
          {query.trim().length < 2 && (
            <div style={{ textAlign: 'center', marginTop: 16 }}>
              <span className="muted">
                Página {currentPage} de {totalPages} • {filtered?.length || 0} produtos
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}


