// pages/privacy.js
import Layout from '../components/Layout';

export default function Privacy() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-3xl font-bold text-navy-800 mb-6">Privacy Policy</h1>
        <div className="prose prose-gray max-w-none">
          <p className="text-gray-600 mb-4">Last updated: January 2024</p>

          <h2 className="text-xl font-semibold text-navy-700 mt-6 mb-3">Information We Collect</h2>
          <p className="text-gray-600 mb-4">
            IndMarket collects information you provide directly to us, such as when you create an account,
            make an inquiry, or communicate with our team. This may include your name, email address,
            and any messages you send.
          </p>

          <h2 className="text-xl font-semibold text-navy-700 mt-6 mb-3">How We Use Your Information</h2>
          <p className="text-gray-600 mb-4">
            We use the information we collect to respond to your inquiries, process your orders,
            communicate with you about your orders, and improve our services.
          </p>

          <h2 className="text-xl font-semibold text-navy-700 mt-6 mb-3">Data Security</h2>
          <p className="text-gray-600 mb-4">
            We implement appropriate technical and organizational measures to protect your personal
            information against unauthorized access, alteration, disclosure, or destruction.
          </p>

          <h2 className="text-xl font-semibold text-navy-700 mt-6 mb-3">Contact Us</h2>
          <p className="text-gray-600 mb-4">
            If you have questions about this Privacy Policy, please contact us at privacy@indmarket.com.
          </p>
        </div>
      </div>
    </Layout>
  );
}