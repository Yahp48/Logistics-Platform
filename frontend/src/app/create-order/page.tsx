'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import { Package, MapPin, Weight, Zap } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

export default function CreateOrderPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    customerId: '',
    storeId: '',
    pickupAddress: '',
    deliveryAddress: '',
    packageWeight: '',
    priority: 'NORMAL',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Get user from localStorage
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      
      const orderData = {
        ...formData,
        customerId: user.id || 'demo-customer-id',
        storeId: formData.storeId || 'store-001',
        packageWeight: parseFloat(formData.packageWeight),
      };

      const response = await axios.post(`${API_URL}/orders`, orderData);
      setSuccess(true);
      
      setTimeout(() => {
        router.push('/orders');
      }, 2000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Sipariş oluşturulamadı');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-8">
        <div className="bg-gray-800 rounded-lg p-12 text-center max-w-md">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Package className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Sipariş Oluşturuldu!</h2>
          <p className="text-gray-400 mb-6">Siparişiniz başarıyla sisteme kaydedildi.</p>
          <p className="text-sm text-gray-500">Sipariş listesine yönlendiriliyorsunuz...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold mb-2">Yeni Sipariş</h1>
            <p className="text-gray-400">Teslimat siparişi oluşturun</p>
          </div>
          <Link
            href="/"
            className="bg-gray-700 hover:bg-gray-600 px-6 py-3 rounded-lg transition"
          >
            İptal
          </Link>
        </div>

        {error && (
          <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-500 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Teslimat Bilgileri</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Alış Adresi
                </label>
                <input
                  type="text"
                  value={formData.pickupAddress}
                  onChange={(e) => setFormData({ ...formData, pickupAddress: e.target.value })}
                  className="w-full bg-gray-700 text-white px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Taksim Meydanı, İstanbul"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Teslim Adresi
                </label>
                <input
                  type="text"
                  value={formData.deliveryAddress}
                  onChange={(e) => setFormData({ ...formData, deliveryAddress: e.target.value })}
                  className="w-full bg-gray-700 text-white px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Kadıköy Sahil, İstanbul"
                  required
                />
              </div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Paket Bilgileri</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 mb-2">
                  <Weight className="w-4 h-4 inline mr-2" />
                  Ağırlık (kg)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0.1"
                  max="10"
                  value={formData.packageWeight}
                  onChange={(e) => setFormData({ ...formData, packageWeight: e.target.value })}
                  className="w-full bg-gray-700 text-white px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="2.5"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">
                  <Zap className="w-4 h-4 inline mr-2" />
                  Öncelik
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  className="w-full bg-gray-700 text-white px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="NORMAL">Normal (1.0x)</option>
                  <option value="URGENT">Acil (1.5x)</option>
                  <option value="CRITICAL">Kritik (2.0x)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-900 to-purple-900 rounded-lg p-6">
            <h3 className="text-lg font-bold mb-2">Tahmini Maliyet</h3>
            <p className="text-gray-300 text-sm mb-4">
              Gerçek fiyat mesafe ve ağırlığa göre hesaplanacaktır
            </p>
            <div className="flex justify-between items-center">
              <span className="text-2xl font-bold">$12 - $20</span>
              <span className="text-sm text-gray-400">Tahmini 15-20 dk</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-4 rounded-lg font-semibold text-lg transition disabled:opacity-50"
          >
            {loading ? 'Oluşturuluyor...' : 'Siparişi Oluştur'}
          </button>
        </form>
      </div>
    </div>
  );
}