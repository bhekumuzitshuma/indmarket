// pages/admin/index.js
import { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { products as initialProducts, categories } from '../../data/products';
import { BiEdit, BiTrash, BiPlus, BiMessage, BiX } from 'react-icons/bi';

export default function AdminPage() {
  const [products, setProducts] = useState([]);
  const [chats, setChats] = useState([]);
  const [activeTab, setActiveTab] = useState('products');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [selectedChat, setSelectedChat] = useState(null);
  const [replyMessage, setReplyMessage] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    category: 'chemicals',
    price: '',
    description: '',
    image: '',
    featured: false,
    stock: '',
    sku: ''
  });

  useEffect(() => {
    // Load products from localStorage or initial data
    const stored = localStorage.getItem('indmarket_products');
    if (stored) {
      setProducts(JSON.parse(stored));
    } else {
      setProducts(initialProducts);
      localStorage.setItem('indmarket_products', JSON.stringify(initialProducts));
    }

    // Load chats from localStorage
    const storedChats = localStorage.getItem('indmarket_chats');
    if (storedChats) {
      setChats(JSON.parse(storedChats));
    } else {
      const dummyChats = [
        {
          id: 1,
          name: 'John Smith',
          email: 'john@labco.com',
          message: 'I need 50 boxes of nitrile gloves. Do you have bulk pricing?',
          timestamp: new Date('2024-01-15T10:30:00'),
          replied: false
        },
        {
          id: 2,
          name: 'Sarah Johnson',
          email: 'sarah@researchlab.org',
          message: 'Is the ethanol available for next-day delivery?',
          timestamp: new Date('2024-01-14T15:45:00'),
          replied: true,
          reply: 'Yes, we offer expedited shipping for orders placed before 2 PM.'
        }
      ];
      setChats(dummyChats);
      localStorage.setItem('indmarket_chats', JSON.stringify(dummyChats));
    }
  }, []);

  const saveProducts = (newProducts) => {
    setProducts(newProducts);
    localStorage.setItem('indmarket_products', JSON.stringify(newProducts));
  };

  const handleAddProduct = () => {
    const newProduct = {
      id: Date.now(),
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock)
    };
    saveProducts([...products, newProduct]);
    setIsModalOpen(false);
    resetForm();
  };

  const handleEditProduct = () => {
    const updatedProducts = products.map(p =>
      p.id === editingProduct.id
        ? { ...editingProduct, ...formData, price: parseFloat(formData.price), stock: parseInt(formData.stock) }
        : p
    );
    saveProducts(updatedProducts);
    setIsModalOpen(false);
    setEditingProduct(null);
    resetForm();
  };

  const handleDeleteProduct = (id) => {
    if (confirm('Are you sure you want to delete this product?')) {
      saveProducts(products.filter(p => p.id !== id));
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: 'chemicals',
      price: '',
      description: '',
      image: '',
      featured: false,
      stock: '',
      sku: ''
    });
  };

  const handleSendReply = (chatId) => {
    const updatedChats = chats.map(chat =>
      chat.id === chatId
        ? { ...chat, replied: true, reply: replyMessage }
        : chat
    );
    setChats(updatedChats);
    localStorage.setItem('indmarket_chats', JSON.stringify(updatedChats));
    setSelectedChat(null);
    setReplyMessage('');
  };

  const handleDeleteChat = (chatId) => {
    if (confirm('Delete this conversation?')) {
      const updatedChats = chats.filter(chat => chat.id !== chatId);
      setChats(updatedChats);
      localStorage.setItem('indmarket_chats', JSON.stringify(updatedChats));
    }
  };

  const openModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        category: product.category,
        price: product.price,
        description: product.description,
        image: product.image,
        featured: product.featured,
        stock: product.stock,
        sku: product.sku
      });
    } else {
      setEditingProduct(null);
      resetForm();
    }
    setIsModalOpen(true);
  };

  return (
    <Layout>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="border-b border-gray-200">
          <div className="flex space-x-4 px-6 pt-4">
            <button
              onClick={() => setActiveTab('products')}
              className={`pb-3 px-2 font-medium transition-colors ${activeTab === 'products'
                  ? 'text-navy-600 border-b-2 border-navy-600'
                  : 'text-gray-500 hover:text-gray-700'
                }`}
            >
              Products Management
            </button>
            <button
              onClick={() => setActiveTab('chats')}
              className={`pb-3 px-2 font-medium transition-colors ${activeTab === 'chats'
                  ? 'text-navy-600 border-b-2 border-navy-600'
                  : 'text-gray-500 hover:text-gray-700'
                }`}
            >
              Customer Chats ({chats.filter(c => !c.replied).length})
            </button>
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'products' && (
            <>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-navy-800">Products</h2>
                <button
                  onClick={() => openModal()}
                  className="bg-navy-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-navy-700 transition"
                >
                  <BiPlus /> Add Product
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left">Name</th>
                      <th className="px-4 py-3 text-left">Category</th>
                      <th className="px-4 py-3 text-left">Price</th>
                      <th className="px-4 py-3 text-left">Stock</th>
                      <th className="px-4 py-3 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(product => (
                      <tr key={product.id} className="border-b hover:bg-gray-50">
                        <td className="px-4 py-3">{product.name}</td>
                        <td className="px-4 py-3 capitalize">{product.category}</td>
                        <td className="px-4 py-3">${product.price.toFixed(2)}</td>
                        <td className="px-4 py-3">{product.stock}</td>
                        <td className="px-4 py-3">
                          <button
                            onClick={() => openModal(product)}
                            className="text-blue-600 hover:text-blue-800 mr-3"
                          >
                            <BiEdit className="text-xl" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <BiTrash className="text-xl" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === 'chats' && (
            <>
              <h2 className="text-2xl font-bold text-navy-800 mb-6">Customer Inquiries</h2>
              <div className="space-y-4">
                {chats.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No messages yet.</p>
                ) : (
                  chats.map(chat => (
                    <div key={chat.id} className="border rounded-lg p-4 hover:shadow-md transition">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold">{chat.name}</h3>
                            <span className="text-xs text-gray-500">
                              {new Date(chat.timestamp).toLocaleString()}
                            </span>
                            {!chat.replied && (
                              <span className="bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full">
                                Unread
                              </span>
                            )}
                          </div>
                          <p className="text-gray-600 mb-2">{chat.message}</p>
                          {chat.reply && (
                            <div className="bg-navy-50 p-3 rounded-lg mt-2">
                              <p className="text-sm text-navy-700 font-medium">Your Reply:</p>
                              <p className="text-gray-700">{chat.reply}</p>
                            </div>
                          )}
                        </div>
                        <div className="flex gap-2">
                          {!chat.replied && (
                            <button
                              onClick={() => setSelectedChat(chat)}
                              className="text-navy-600 hover:text-navy-700"
                            >
                              <BiMessage className="text-xl" />
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteChat(chat.id)}
                            className="text-red-500 hover:text-red-600"
                          >
                            <BiTrash />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Reply Modal */}
      {selectedChat && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Reply to {selectedChat.name}</h3>
              <button onClick={() => setSelectedChat(null)}>
                <BiX className="text-2xl" />
              </button>
            </div>
            <p className="text-gray-600 mb-3 p-3 bg-gray-50 rounded-lg">{selectedChat.message}</p>
            <textarea
              value={replyMessage}
              onChange={(e) => setReplyMessage(e.target.value)}
              placeholder="Type your reply..."
              className="w-full p-3 border rounded-lg mb-4 h-32"
            />
            <div className="flex gap-3">
              <button
                onClick={() => handleSendReply(selectedChat.id)}
                className="flex-1 bg-navy-600 text-white py-2 rounded-lg hover:bg-navy-700"
              >
                Send Reply
              </button>
              <button
                onClick={() => setSelectedChat(null)}
                className="flex-1 border py-2 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">{editingProduct ? 'Edit Product' : 'Add Product'}</h3>
              <button onClick={() => setIsModalOpen(false)}>
                <BiX className="text-2xl" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                >
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Price (USD)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full p-2 border rounded-lg"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Stock</label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    className="w-full p-2 border rounded-lg"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">SKU</label>
                <input
                  type="text"
                  value={formData.sku}
                  onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                  rows="3"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Image URL</label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                  placeholder="https://..."
                />
              </div>
              <div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  />
                  <span>Featured Product</span>
                </label>
              </div>
              <button
                onClick={editingProduct ? handleEditProduct : handleAddProduct}
                className="w-full bg-navy-600 text-white py-2 rounded-lg hover:bg-navy-700"
              >
                {editingProduct ? 'Update Product' : 'Add Product'}
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}