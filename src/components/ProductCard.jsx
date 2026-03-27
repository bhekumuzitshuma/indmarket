// components/ProductCard.js
import Image from 'next/image';
import Link from 'next/link';
import { BiCart, BiHeart } from 'react-icons/bi';
import { useCart } from '../utils/cartUtils';
import { useState } from 'react';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    setIsAdding(true);
    addToCart(product);
    setTimeout(() => setIsAdding(false), 500);
  };

  return (
    <Link href={`/product/${product.id}`} className="group">
      <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
        <div className="relative h-48 bg-gray-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.featured && (
            <span className="absolute top-3 left-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              Featured
            </span>
          )}
        </div>
        <div className="p-4">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-gray-800 line-clamp-2 flex-1">{product.name}</h3>
          </div>
          <p className="text-sm text-gray-500 mb-2 capitalize">{product.category}</p>
          <div className="flex items-center justify-between mt-3">
            <div>
              <span className="text-2xl font-bold text-navy-700">${product.price.toFixed(2)}</span>
              <span className="text-xs text-gray-500 ml-1">USD</span>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={isAdding}
              className="bg-navy-600 hover:bg-navy-700 text-white p-2 rounded-full transition-all duration-300 transform hover:scale-110 disabled:opacity-50"
            >
              <BiCart className="text-xl" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}