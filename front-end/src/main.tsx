import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import Home from './pages/Home.tsx'
import Login from './pages/Login.tsx'
import NotFound from './pages/NotFound.tsx'
import LandingPage from './pages/Landing.tsx'
import CartPage from './pages/Cart.tsx'
import { AppHeader } from './components/AppHeader'
import { useEffect } from 'react'
import { useAuth } from './lib/auth'
import RegisterPage from './pages/Register.tsx'

const withLayout = (element: React.ReactNode) => (
  <div>
    <AppHeader />
    <div>{element}</div>
  </div>
);

const router = createBrowserRouter([
  { path: '/', element: withLayout(<LandingPage />) },
  { path: '/produtos', element: withLayout(<Home />) },
  { path: '/carrinho', element: withLayout(<CartPage />) },
  { path: '/login', element: withLayout(<Login />) },
  { path: '/cadastro', element: withLayout(<RegisterPage />) },
  { path: '*', element: withLayout(<NotFound />) },
])

function App() {
  useEffect(() => {
    useAuth.getState().hydrate();
  }, []);
  return <RouterProvider router={router} />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
