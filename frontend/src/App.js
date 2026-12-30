import React from 'react';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import './App.css';
import { I18nProvider, useI18n } from './i18n/I18nContext';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import CasesPage from './pages/CasesPage';
import CaseDetailPage from './pages/CaseDetailPage';
import BlogPage from './pages/BlogPage';
import BlogDetailPage from './pages/BlogDetailPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import IsoQuizPage from './pages/IsoQuizPage';
import LegalPage from './pages/LegalPage';
import SectorsPage from './pages/SectorsPage';
import { CookieConsent } from './components/CookieConsent';

function NotFound() {
  const { t } = useI18n();
  return (
    <main className="pt-40 pb-32 container-prose text-center" data-testid="not-found-page">
      <span className="eyebrow">404</span>
      <h1 className="font-display text-5xl md:text-7xl text-white mt-6">
        Page not found
      </h1>
      <Link to="/" className="mt-10 inline-flex btn-primary" data-testid="not-found-home-cta">
        {t.nav.home}
      </Link>
    </main>
  );
}

function AppShell() {
  return (
    <div className="min-h-screen bg-navy-800 text-chrome-100">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/case-studies" element={<CasesPage />} />
        <Route path="/case-studies/:slug" element={<CaseDetailPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/iso-readiness" element={<IsoQuizPage />} />
        <Route path="/sectors" element={<SectorsPage />} />
        <Route path="/privacy" element={<LegalPage />} />
        <Route path="/terms" element={<LegalPage />} />
        <Route path="/cookies" element={<LegalPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <CookieConsent />
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppShell />
      </BrowserRouter>
    </I18nProvider>
  );
}
