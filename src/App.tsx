/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BookingDrawer } from './components/BookingDrawer';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PageRoute } from './data/salonData';
import { AboutPage } from './pages/AboutPage';
import { AdditionalServicesPage } from './pages/AdditionalServicesPage';
import { ContactPage } from './pages/ContactPage';
import { GroomingServicesPage } from './pages/GroomingServicesPage';
import { HomePage } from './pages/HomePage';
import { ServicesHubPage } from './pages/ServicesHubPage';
import { TeethCleaningPage } from './pages/TeethCleaningPage';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/services',
  '/services/grooming',
  '/services/teeth-cleaning',
  '/services/additional',
  '/contact',
];

function parseRouteFromLocation(): PageRoute {
  if (typeof window === 'undefined') return '/';
  const rawHash = window.location.hash.replace(/^#/, '');
  const candidate = (rawHash || '/').replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(candidate as PageRoute)) {
    return candidate as PageRoute;
  }
  const pathNormalized = window.location.pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(pathNormalized as PageRoute)) {
    return pathNormalized as PageRoute;
  }
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseRouteFromLocation());
  const [bookingOpen, setBookingOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onHashOrPop = () => {
      setRoute(parseRouteFromLocation());
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, []);

  const navigate = (nextRoute: PageRoute) => {
    if (nextRoute !== route) {
      window.location.hash = nextRoute === '/' ? '' : nextRoute;
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBooking = (service?: string) => {
    setPreselectedService(service);
    setBookingOpen(true);
  };

  const renderPage = () => {
    switch (route) {
      case '/about':
        return <AboutPage onNavigate={navigate} onOpenBooking={openBooking} />;
      case '/services':
        return <ServicesHubPage onNavigate={navigate} onOpenBooking={openBooking} />;
      case '/services/grooming':
        return <GroomingServicesPage onNavigate={navigate} onOpenBooking={openBooking} />;
      case '/services/teeth-cleaning':
        return <TeethCleaningPage onNavigate={navigate} onOpenBooking={openBooking} />;
      case '/services/additional':
        return <AdditionalServicesPage onNavigate={navigate} onOpenBooking={openBooking} />;
      case '/contact':
        return <ContactPage />;
      case '/':
      default:
        return <HomePage onNavigate={navigate} onOpenBooking={openBooking} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#1E2B7B]">
      <Navbar currentRoute={route} onNavigate={navigate} onOpenBooking={openBooking} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} onOpenBooking={openBooking} />
      <BookingDrawer
        isOpen={bookingOpen}
        initialService={preselectedService}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
