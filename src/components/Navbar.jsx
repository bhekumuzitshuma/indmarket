// components/Navbar.js
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { BiSearch, BiShoppingBag, BiMessage, BiUser, BiMenu, BiX } from 'react-icons/bi';
import { useCart } from '../utils/cartUtils';

export default function Navbar() {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const { getCartCount } = useCart();

  useEffect(() => {
    setCartCount(getCartCount());
    const handleStorageChange = () => setCartCount(getCartCount());
    window.addEventListener('cartUpdated', handleStorageChange);
    return () => window.removeEventListener('cartUpdated', handleStorageChange);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home', icon: null },
    { href: '/search', label: 'Shop', icon: BiSearch },
    { href: '/cart', label: 'Cart', icon: BiShoppingBag, badge: cartCount },
    { href: '/inbox', label: 'Inbox', icon: BiMessage },
    { href: '/admin', label: 'Admin', icon: BiUser },
  ];

  return (
    <nav className="bg-navy-800 text-black backdrop-blur-3xl sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              IndMarket
            </span>
            <span className="text-xs bg-blue-600 px-2 py-1 rounded-full">LAB SUPPLIES</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = router.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center space-x-1 transition-colors ${
                    isActive ? 'text-cyan-400' : 'hover:text-cyan-400'
                  }`}
                >
                  {Icon && <Icon className="text-xl" />}
                  <span>{link.label}</span>
                  {link.badge > 0 && (
                    <span className="bg-red-500 text-white text-xs rounded-full px-2 py-0.5 ml-1">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-navy-700"
          >
            {isMenuOpen ? <BiX className="text-2xl" /> : <BiMenu className="text-2xl" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-navy-700 border-t border-navy-600">
          <div className="px-4 py-3 space-y-3">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = router.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center space-x-3 py-2 transition-colors ${
                    isActive ? 'text-cyan-400' : 'hover:text-cyan-400'
                  }`}
                >
                  {Icon && <Icon className="text-xl" />}
                  <span>{link.label}</span>
                  {link.badge > 0 && (
                    <span className="bg-red-500 text-white text-xs rounded-full px-2 py-0.5">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}