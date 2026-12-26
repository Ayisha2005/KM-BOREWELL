import React, { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { BusinessProvider } from './context/BusinessContext';
import { ThemeProvider } from './context/ThemeContext';
import { MainLayout } from './layouts/MainLayout';
import { WelcomeIntro } from './components/WelcomeIntro';
import { HomePage } from './pages/HomePage';
import { BorewellsPage } from './pages/BorewellsPage';
import { EnterprisesPage } from './pages/EnterprisesPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

const INTRO_SESSION_KEY = 'km_intro_seen';

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const handleEnterWebsite = () => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // ignore storage issues
    }
    setShowIntro(false);
  };

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <BusinessProvider>
          <AnimatePresence>
            {showIntro && <WelcomeIntro onEnter={handleEnterWebsite} />}
          </AnimatePresence>

          <BrowserRouter>
            <Routes>
              <Route element={<MainLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/borewells" element={<BorewellsPage />} />
                <Route path="/enterprises" element={<EnterprisesPage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/products/:slug" element={<ProductDetailPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<HomePage />} />
              </Route>
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </BrowserRouter>
        </BusinessProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
