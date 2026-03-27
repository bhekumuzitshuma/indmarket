// components/Layout.js
import Navbar from './Navbar';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

export default function Layout({ children }) {
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Simple admin detection based on route
    setIsAdmin(router.pathname.startsWith('/admin'));
  }, [router.pathname]);

  return (
    <div className={`min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 ${!isAdmin ? 'pattern-bg' : ''}`}>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      <footer className="bg-navy-900 text-black mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">IndMarket</h3>
              <p className="text-gray-600">Your trusted partner for laboratory supplies and chemicals.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="/" className="hover:text-white">Home</a></li>
                <li><a href="/search" className="hover:text-white">Shop</a></li>
                <li><a href="/cart" className="hover:text-white">Cart</a></li>
                <li><a href="/inbox" className="hover:text-white">Inbox</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="/privacy" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-white">Terms of Service</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-gray-600">Email: support@indmarket.com</p>
              <p className="text-gray-600">Phone: (555) 123-4567</p>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
            <p>&copy; 2024 IndMarket. All prices in USD.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}