import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import React, { Suspense, useState } from 'react';
import { Ship, MessageCircle, Menu, X, Mail } from 'lucide-react';
import { WHATSAPP_URL, APP_NAME, APP_EMAIL } from './utils/constants';
import './styles.css';

const WhatsAppPage = React.lazy(() => import('./pages/WhatsAppPage'));
const SelectionPage = React.lazy(() => import('./pages/SelectionPage'));
const GroupBuyPage = React.lazy(() => import('./pages/GroupBuyPage'));
const HomePage = React.lazy(() => import('./pages/HomePage'));
const DestockagePage = React.lazy(() => import('./pages/DestockagePage'));
const DropshippingPage = React.lazy(() => import('./pages/DropshippingPage'));
const ContactPage = React.lazy(() => import('./pages/ContactPage'));
const MarinePage = React.lazy(() => import('./pages/MarinePage'));
const ShowroomPage = React.lazy(() => import('./pages/ShowroomPage'));
const TrackingPage = React.lazy(() => import('./pages/TrackingPage'));
const TransportPage = React.lazy(() => import('./pages/TransportPage'));
const OrderConfirmPage = React.lazy(() => import('./pages/OrderConfirmPage'));
const LegalPage = React.lazy(() => import('./pages/LegalPage'));
const PartnershipPage = React.lazy(() => import('./pages/PartnershipPage'));

function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = [
    { to: '/', label: 'Accueil' },
    { to: '/destockage', label: 'Stock local' },
    { to: '/marketplace', label: 'Boutique' },
    { to: '/achats-groupes', label: 'Achats groupés' },
    { to: '/marine', label: 'Marine' },
    { to: '/suivi', label: 'Suivi' },
    { to: '/whatsapp', label: 'Devis WhatsApp' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <nav className="navbar">
        <div className="navInner">
          <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
            <Ship size={28} /><span>IKABAY</span>
          </Link>
          <button
            className="hamburger"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className={`navLinks${menuOpen ? ' open' : ''}`}>
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} className="navLink" onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
      <main className="appMain">{children}</main>
      <footer className="footer">
        <div className="footerInner">
          <div className="footerBrand"><Ship size={20} /><span>{APP_NAME}</span></div>
          <div className="footerLinks">
            <a href={`mailto:${APP_EMAIL}`} className="footerLink"><Mail size={16} /> {APP_EMAIL}</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="footerLink"><MessageCircle size={16} /> WhatsApp</a>
            <Link to="/legal" className="footerLink">Mentions légales</Link>
            <Link to="/partenariat" className="footerLink">Partenariat</Link>
          </div>
          <p className="footerCopy">&copy; {new Date().getFullYear()} {APP_NAME}. Tous droits réservés.</p>
        </div>
      </footer>
      <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="waFloating" aria-label="Contactez-nous sur WhatsApp">
        <MessageCircle size={28} />
      </a>
    </>
  );
}

function LoadingFallback() {
  return <div className="loading"><Ship size={32} className="loadingSpin" /><p>Chargement…</p></div>;
}

function NotFoundPage() {
  return (
    <section className="pageSection" style={{ textAlign: 'center', paddingTop: 80, paddingBottom: 100 }}>
      <div className="badge" style={{ marginBottom: 14 }}>Page introuvable</div>
      <h1>Cette page n’est pas disponible</h1>
      <p style={{ color: '#516866', maxWidth: 620, margin: '0 auto 22px' }}>Utilisez le menu pour revenir à la boutique IKABAY.</p>
      <Link to="/" className="btn btnPrimary">Retour accueil</Link>
    </section>
  );
}
export { Layout };

export default function App() {
  const basename = import.meta.env.BASE_URL && import.meta.env.BASE_URL !== '/' ? import.meta.env.BASE_URL : undefined;
  return (
    <BrowserRouter basename={basename}>
      <Layout>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/destockage" element={<DestockagePage />} />
            <Route path="/achats-groupes" element={<GroupBuyPage />} />
            <Route path="/marketplace" element={<DropshippingPage />} />
            <Route path="/whatsapp" element={<WhatsAppPage />} />
            <Route path="/devis" element={<Navigate to="/whatsapp" replace />} />
            <Route path="/rfq" element={<Navigate to="/whatsapp" replace />} />
            <Route path="/catalogue" element={<Navigate to="/marketplace" replace />} />
            <Route path="/dropshipping" element={<Navigate to="/marketplace" replace />} />
            <Route path="/showroom" element={<ShowroomPage />} />
            <Route path="/marine" element={<SelectionPage />} />
            <Route path="/suivi" element={<TrackingPage />} />
            <Route path="/transport" element={<TransportPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/commande-confirmee" element={<OrderConfirmPage />} />
            <Route path="/legal" element={<LegalPage />} />
            <Route path="/partenariat" element={<PartnershipPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}
