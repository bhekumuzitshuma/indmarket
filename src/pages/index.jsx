// pages/index.js
import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { BiSearch, BiArrowToRight, BiFlask,BiMicroscope } from 'react-icons/bi';
import { CiBeaker1 } from "react-icons/ci";
import { BsFlaskFlorence } from "react-icons/bs";
import { GiMicroscope } from "react-icons/gi";

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
    setFeaturedProducts(products.filter(p => p.featured).slice(0, 4));
    setLatestProducts(products.slice(0, 4));
  }, []);

  const stats = [
    { label: 'Products', value: '500+', icon: BsFlaskFlorence },
    { label: 'Happy Customers', value: '2,000+', icon: CiBeaker1 },
    { label: 'Lab Supplies', value: '50+', icon: GiMicroscope },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-navy-900 to-navy-700 text-black mb-16">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:30px_30px]" />
        <div className="relative px-8 py-16 md:py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            IndMarket
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Premium Laboratory Chemicals & Scientific Supplies
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/search"
              className="inline-flex items-center justify-center px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-xl font-semibold transition-all transform hover:scale-105"
            >
              Shop Now <BiArrowToRight className="ml-2" />
            </a>
            <a
              href="/inbox"
              className="inline-flex items-center justify-center px-6 py-3 bg-navy-600 hover:bg-navy-500 rounded-xl font-semibold transition-all"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-shadow">
              <Icon className="text-4xl text-navy-600 mx-auto mb-3" />
              <div className="text-3xl font-bold text-navy-800">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Featured Products */}
      <section className="mb-16">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-navy-800">🔥 Featured Products</h2>
          <a href="/search" className="text-cyan-600 hover:text-cyan-700 font-semibold flex items-center">
            View All <BiArrowToRight className="ml-1" />
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="mb-16">
        <h2 className="text-2xl md:text-3xl font-bold text-navy-800 mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.filter(c => c.id !== 'all').map(cat => (
            <a
              key={cat.id}
              href={`/search?category=${cat.id}`}
              className="bg-white rounded-xl p-4 text-center hover:shadow-md transition-all hover:-translate-y-1"
            >
              <div className="text-3xl mb-2">🧪</div>
              <div className="font-medium text-gray-700 capitalize">{cat.name}</div>
            </a>
          ))}
        </div>
      </section>

      {/* Latest Products */}
      <section>
        <h2 className="text-2xl md:text-3xl font-bold text-navy-800 mb-6">New Arrivals</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {latestProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </Layout>
  );
}