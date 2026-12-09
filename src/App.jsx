import { Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import Layout from './shared/components/layout/Layout';
import ErrorBoundary from './shared/components/ErrorBoundary';

const HomePage = lazy(() => import('./features/home/pages/HomePage'));
const AboutPage = lazy(() => import('./features/about/pages/AboutPage'));
const ContactPage = lazy(() => import('./features/contact/pages/ContactPage'));
const MarcasPage = lazy(() => import('./features/brands/pages/MarcasPage'));
const BrandDetailPage = lazy(() => import('./features/brands/pages/BrandDetailPage'));
const ProductsPage = lazy(() => import('./features/products/pages/ProductsPage'));
const ProductDetailPage = lazy(() => import('./features/products/pages/ProductDetailPage'));
const GasPage = lazy(() => import('./features/gas/pages/GasPage'));
const PrivacidadPage = lazy(() => import('./features/legal/pages/PrivacidadPage'));
const PromotionsPage = lazy(() => import('./features/promotions/pages/PromotionsPage'));
const NotFoundPage = lazy(() => import("./features/not-found/pages/NotFoundPage"));


function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<div className="p-10 text-center text-xl">Cargando...</div>}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/nosotros" element={<AboutPage />} />
            <Route path="/contacto" element={<ContactPage />} />
            <Route path="/marcas" element={<MarcasPage />} />
            <Route path="/marcas/:id" element={<BrandDetailPage />} />
            <Route path="/productos" element={<ProductsPage />} />
            <Route path="/productos/:id" element={<ProductDetailPage />} />
            <Route path="/gas" element={<GasPage />} />
            <Route path="/privacidad" element={<PrivacidadPage />} />
            <Route path="/promociones" element={<PromotionsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

export default App;