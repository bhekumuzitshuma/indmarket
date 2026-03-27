// pages/cart.js
import { useState } from 'react';
import Layout from '../components/Layout';
import Image from 'next/image';
import Link from 'next/link';
import { BiTrash, BiPlus, BiMinus, BiArrowToRight } from 'react-icons/bi';
import { useCart } from '../utils/cartUtils';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simulate checkout process
    setTimeout(() => {
      window.location.href = '/inbox';
    }, 1000);
  };

  if (cart.length === 0) {
    return (
      <Layout>
        <div className="text-center py-16">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Your Cart is Empty</h1>
          <p className="text-gray-600 mb-6">Browse our products and add items to your cart.</p>
          <Link
            href="/search"
            className="inline-flex items-center bg-navy-600 text-white px-6 py-3 rounded-xl hover:bg-navy-700"
          >
            Continue Shopping <BiArrowToRight className="ml-2" />
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <h1 className="text-3xl font-bold text-navy-800 mb-8">Shopping Cart</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <div className="divide-y">
              {cart.map((item) => (
                <div key={item.id} className="p-6 flex gap-4">
                  <div className="relative w-24 h-24 bg-gray-100 rounded-lg flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-800">{item.name}</h3>
                        <p className="text-sm text-gray-500 capitalize">{item.category}</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-600"
                      >
                        <BiTrash className="text-xl" />
                      </button>
                    </div>
                    <div className="flex justify-between items-center mt-3">
                      <div className="flex items-center border rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-1 hover:bg-gray-100"
                        >
                          <BiMinus />
                        </button>
                        <span className="w-10 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-1 hover:bg-gray-100"
                        >
                          <BiPlus />
                        </button>
                      </div>
                      <div className="font-bold text-navy-700">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 bg-gray-50 border-t">
              <button
                onClick={clearCart}
                className="text-red-500 hover:text-red-600 text-sm"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-md p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${getCartTotal().toFixed(2)} USD</span>
                </div>
              </div>
            </div>
            <button
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="w-full bg-navy-600 text-white py-3 rounded-xl font-semibold hover:bg-navy-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isCheckingOut ? 'Processing...' : 'Proceed to Inquiry'}
              <BiArrowRight />
            </button>
            <p className="text-xs text-gray-500 text-center mt-3">
              You'll be redirected to chat with our team to complete your order.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}