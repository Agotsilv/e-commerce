import { Link } from 'react-router-dom';

export default function NotFound() {
 return (
  <div className="max-w-lg mx-auto p-6 text-center">
   <h1 className="text-2xl font-semibold mb-2">Página não encontrada</h1>
   <p className="text-gray-600 mb-4">A URL acessada não existe.</p>
   <Link className="text-blue-600 hover:underline" to="/">Ir para a Home</Link>
  </div>
 );
}


