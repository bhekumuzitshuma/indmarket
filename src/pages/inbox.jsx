// pages/inbox.js
import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { BiSend, BiCheck } from 'react-icons/bi';

export default function InboxPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  useEffect(() => {
    // Get cart data from localStorage
    const cart = localStorage.getItem('indmarket_cart');
    if (cart && JSON.parse(cart).length > 0) {
      setOrderDetails(JSON.parse(cart));
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const chatMessage = {
      id: Date.now(),
      name,
      email,
      message: orderDetails
        ? `${message}\n\nOrder Details: ${JSON.stringify(orderDetails, null, 2)}`
        : message,
      timestamp: new Date(),
      replied: false
    };

    // Save to localStorage
    const existingChats = localStorage.getItem('indmarket_chats');
    const chats = existingChats ? JSON.parse(existingChats) : [];
    chats.push(chatMessage);
    localStorage.setItem('indmarket_chats', JSON.stringify(chats));

    setIsSent(true);
    setName('');
    setEmail('');
    setMessage('');

    // Clear cart after sending inquiry
    localStorage.removeItem('indmarket_cart');
    window.dispatchEvent(new Event('cartUpdated'));

    setTimeout(() => setIsSent(false), 3000);
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-navy-700 to-navy-800 p-6 text-white">
            <h1 className="text-2xl font-bold mb-2">Contact Store Keeper</h1>
            <p className="text-gray-600">
              Have questions about your order? Need bulk pricing? Send us a message and we'll get back to you within 24 hours.
            </p>
          </div>

          <div className="p-6">
            {orderDetails && orderDetails.length > 0 && (
              <div className="mb-6 p-4 bg-cyan-50 rounded-lg border border-cyan-200">
                <h3 className="font-semibold text-cyan-800 mb-2">🛒 You have items in your cart:</h3>
                <div className="space-y-1">
                  {orderDetails.map((item, idx) => (
                    <div key={idx} className="text-sm text-cyan-700">
                      {item.name} x {item.quantity} - ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-cyan-600 mt-2">
                  These items will be included in your inquiry.
                </p>
              </div>
            )}

            {isSent && (
              <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg flex items-center gap-2">
                <BiCheck className="text-xl" /> Message sent successfully! We'll contact you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-1">Your Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-navy-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-navy-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Your Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows="6"
                  placeholder="Tell us about your requirements, products you're interested in, or any questions..."
                  className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-navy-500"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-navy-600 text-white py-3 rounded-xl font-semibold hover:bg-navy-700 transition-all flex items-center justify-center gap-2"
              >
                <BiSend /> Send Message
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-500">
              <p>Our store keeper will respond to your inquiry via email within 24 hours.</p>
              <p className="mt-1">For urgent matters, call us at (555) 123-4567</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}