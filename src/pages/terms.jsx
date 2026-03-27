// pages/terms.js
import Layout from '../components/Layout';

export default function Terms() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-3xl font-bold text-navy-800 mb-6">Terms of Service</h1>
        <div className="prose prose-gray max-w-none">
          <p className="text-gray-600 mb-4">Effective date: January 2024</p>

          <h2 className="text-xl font-semibold text-navy-700 mt-6 mb-3">Acceptance of Terms</h2>
          <p className="text-gray-600 mb-4">
            By accessing or using IndMarket, you agree to be bound by these Terms of Service.
          </p>

          <h2 className="text-xl font-semibold text-navy-700 mt-6 mb-3">Products and Pricing</h2>
          <p className="text-gray-600 mb-4">
            All products displayed on our site are subject to availability. Prices are in USD and
            may change without notice. We reserve the right to limit quantities of any products.
          </p>

          <h2 className="text-xl font-semibold text-navy-700 mt-6 mb-3">Inquiry Process</h2>
          <p className="text-gray-600 mb-4">
            When you submit an inquiry through our site, it will be reviewed by our team. We will
            contact you via email to discuss your order details, availability, and final pricing.
          </p>

          <h2 className="text-xl font-semibold text-navy-700 mt-6 mb-3">Shipping and Delivery</h2>
          <p className="text-gray-600 mb-4">
            Shipping costs and delivery times will be confirmed during the inquiry process. We ship
            to all US states and select international locations.
          </p>

          <h2 className="text-xl font-semibold text-navy-700 mt-6 mb-3">Limitation of Liability</h2>
          <p className="text-gray-600 mb-4">
            IndMarket shall not be liable for any indirect, incidental, or consequential damages
            arising from the use of our products or services.
          </p>
        </div>
      </div>
    </Layout>
  );
}