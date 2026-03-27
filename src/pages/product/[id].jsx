// pages/product/[id].js
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { products } from '../../data/products';
import Image from 'next/image';
import Link from 'next/link';
import { BiCart, BiArrowToLeft, BiCheck } from 'react-icons/bi';
import { useCart } from '../../utils/cartUtils';

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    if (id) {
      const found = products.find(p => p.id === parseInt(id));
      setProduct(found);
    }
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (!product) {
    return (
      <Layout>
        <div className="text-center py-12">Loading...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <button
        onClick={() => router.back()}
        className="flex items-center text-gray-600 hover:text-navy-600 mb-6 transition"
      >
        <BiArrowToLeft className="mr-1" /> Back
      </button>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8 p-6 md:p-8">
          {/* Product Image */}
          <div className="relative h-80 md:h-96 bg-gray-100 rounded-xl">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover rounded-xl"
            />
          </div>

          {/* Product Info */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sm text-gray-500 capitalize">{product.category}</span>
              {product.featured && (
                <span className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded-full">
                  Featured
                </span>
              )}
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-3">{product.name}</h1>
            <p className="text-gray-600 mb-4 leading-relaxed">{product.description}</p>

            <div className="border-t border-b py-4 my-4">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">SKU:</span>
                <span className="font-mono">{product.sku}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Stock:</span>
                <span className={product.stock > 10 ? 'text-green-600' : 'text-orange-600'}>
                  {product.stock > 0 ? `${product.stock} units` : 'Out of stock'}
                </span>
              </div>
            </div>

            <div className="mb-6">
              <span className="text-4xl font-bold text-navy-700">${product.price.toFixed(2)}</span>
              <span className="text-gray-500 ml-2">USD</span>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-xl hover:bg-gray-100"
                >
                  -
                </button>
                <span className="w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 text-xl hover:bg-gray-100"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={added}
                className="flex-1 bg-navy-600 text-white py-3 rounded-xl font-semibold hover:bg-navy-700 transition-all transform hover:scale-105 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {added ? <><BiCheck className="text-xl" /> Added!</> : <><BiCart /> Add to Cart</>}
              </button>
            </div>

            <Link
              href="/inbox"
              className="block text-center text-cyan-600 hover:text-cyan-700 font-semibold border border-cyan-200 rounded-xl py-3 transition"
            >
              Have questions? Chat with our team →
            </Link>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-navy-800 mb-6">You might also like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4).map(related => (
            <Link key={related.id} href={`/product/${related.id}`} className="bg-white rounded-xl overflow-hidden shadow hover:shadow-md transition">
              <div className="relative h-40 bg-gray-100">
                <Image src={related.image} alt={related.name} fill className="object-cover" />
              </div>
              <div className="p-3">
                <h3 className="font-medium text-sm line-clamp-2">{related.name}</h3>
                <p className="text-navy-700 font-bold mt-2">${related.price.toFixed(2)}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}