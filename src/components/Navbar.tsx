import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PageRoute } from '../data/salonData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenBooking: (preselectedService?: string) => void;
}

const SERVICE_SUBLINKS: { label: string; route: PageRoute; description: string }[] = [
  {
    label: 'All Services Overview',
    route: '/services',
    description: 'Explore grooming, dental care & spa add-ons',
  },
  {
    label: 'Grooming Services',
    route: '/services/grooming',
    description: 'Full grooms, breed styling & feline care',
  },
  {
    label: 'Non-Anesthetic Teeth Cleaning',
    route: '/services/teeth-cleaning',
    description: 'Gentle anesthesia-free scaling & polish',
  },
  {
    label: 'Additional Services',
    route: '/services/additional',
    description: 'Nails, de-matting, blueberry facials & more',
  },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  onOpenBooking,
}) => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLinkClick = (route: PageRoute) => {
    setServicesOpen(false);
    setMobileOpen(false);
    onNavigate(route);
  };

  const isServicesActive = currentRoute.startsWith('/services');

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-[background-color,border-color,box-shadow] duration-200 border-b ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-slate-200 shadow-xs'
          : 'bg-white border-slate-200/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[76px] flex items-center justify-between gap-8">
        {/* Zone 1: Official City Pooch Logo */}
        <button
          type="button"
          onClick={() => handleLinkClick('/')}
          aria-label="City Pooch Home"
          className="inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D80076] rounded"
        >
          <img
            src="./assets/aistudio/3_d915875e.png"
            alt="City Pooch"
            className="h-9 md:h-11 w-auto object-contain"
          />
        </button>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            className={`relative py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D80076] ${
              currentRoute === '/' ? 'text-[#1E2B7B] font-semibold' : 'hover:text-[#1E2B7B]'
            }`}
          >
            Home
            {currentRoute === '/' && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#D80076]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/about')}
            className={`relative py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D80076] ${
              currentRoute === '/about' ? 'text-[#1E2B7B] font-semibold' : 'hover:text-[#1E2B7B]'
            }`}
          >
            About Us
            {currentRoute === '/about' && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#D80076]" aria-hidden="true" />
            )}
          </button>

          {/* Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`relative py-2 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D80076] ${
                isServicesActive ? 'text-[#1E2B7B] font-semibold' : 'hover:text-[#1E2B7B]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              {isServicesActive && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#D80076]" aria-hidden="true" />
              )}
            </button>

            {servicesOpen && (
              <div role="menu" className="absolute left-0 top-full pt-2 w-72 z-50">
                <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-2">
                  {SERVICE_SUBLINKS.map((item) => {
                    const active = currentRoute === item.route;
                    return (
                      <button
                        key={item.route}
                        type="button"
                        role="menuitem"
                        onClick={() => handleLinkClick(item.route)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-lg transition-colors cursor-pointer block ${
                          active
                            ? 'bg-[#D80076]/8 text-[#D80076]'
                            : 'hover:bg-slate-50 text-[#1E2B7B]'
                        }`}
                      >
                        <div className="text-sm font-semibold whitespace-nowrap">{item.label}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{item.description}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('/contact')}
            className={`relative py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D80076] ${
              currentRoute === '/contact' ? 'text-[#1E2B7B] font-semibold' : 'hover:text-[#1E2B7B]'
            }`}
          >
            Contact
            {currentRoute === '/contact' && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#D80076]" aria-hidden="true" />
            )}
          </button>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D80076]"
          >
            Book Appointment
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#1E2B7B] hover:bg-slate-50 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1">
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium cursor-pointer ${
              currentRoute === '/' ? 'bg-[#D80076]/8 text-[#D80076]' : 'text-[#1E2B7B]'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('/about')}
            className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium cursor-pointer ${
              currentRoute === '/about' ? 'bg-[#D80076]/8 text-[#D80076]' : 'text-[#1E2B7B]'
            }`}
          >
            About Us
          </button>

          <div className="pt-1 pb-2 border-y border-slate-100 my-1 space-y-1">
            <div className="px-3 py-1 text-xs font-semibold text-slate-400">Services</div>
            {SERVICE_SUBLINKS.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => handleLinkClick(item.route)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
                  currentRoute === item.route
                    ? 'bg-[#D80076]/8 text-[#D80076]'
                    : 'text-[#1E2B7B] hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('/contact')}
            className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium cursor-pointer ${
              currentRoute === '/contact' ? 'bg-[#D80076]/8 text-[#D80076]' : 'text-[#1E2B7B]'
            }`}
          >
            Contact
          </button>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors cursor-pointer"
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
