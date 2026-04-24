
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Trang chủ', href: '/' },
    { name: 'Khuyến mãi', href: '/promotions' },
    { name: 'Về chúng tôi', href: '/about' },
    { name: 'Liên hệ', href: '/contact' },
    { name: 'Hướng dẫn', href: '/guide' },
    { name: 'Chính sách', href: '/policy' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-card border-b border-border sticky top-[40px] z-30 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12 sm:h-14">
          <Link to="/" className="flex items-center gap-2">
            <img 
              src="https://horizons-cdn.hostinger.com/8b3954a4-8f9a-4295-aea9-759e346150c0/7450785f8f6f8ba1eca3f73dbe3ce900.png" 
              alt="VNPT Logo" 
              className="h-7 sm:h-8 w-auto object-contain"
            />
            <span className="text-base sm:text-lg font-bold text-foreground hidden sm:inline-block">VNPT TP.HCM</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-all duration-200 ${
                  isActive(item.href)
                    ? 'text-primary font-semibold bg-primary/10'
                    : 'text-foreground hover:text-primary hover:bg-muted'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <a 
              href="tel:0823182382"
              className="ml-2 px-3 py-1.5 text-xs sm:text-sm font-semibold text-primary bg-primary/5 hover:bg-primary/10 rounded-md transition-colors"
            >
              0823 182 382
            </a>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden transition-all duration-200 h-8 w-8 p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-3 border-t border-border">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                  isActive(item.href)
                    ? 'text-primary font-semibold bg-primary/10'
                    : 'text-foreground hover:text-primary hover:bg-muted'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <a 
              href="tel:0823182382"
              onClick={() => setMobileMenuOpen(false)}
              className="block mt-2 px-3 py-2 text-sm font-semibold text-primary bg-primary/5 rounded-md"
            >
              0823 182 382
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
