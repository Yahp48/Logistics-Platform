'use client';

import { useEffect, useState } from 'react';
import { Package, Clock, MapPin } from 'lucide-react';
import axios from 'axios';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get(`${API_URL}/orders`);
      setOrders(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  const getStatusColor = (status: string) => {
    const colors: any = {
      PENDING: 'bg-yellow-500',
      ASSIGNED: 'bg-blue-500',
      PICKED_UP: 'bg-purple-500',
      IN_TRANSIT: 'bg-indigo-500',
      DELIVERED: 'bg-green-500',
      CANCELLED: 'bg-red-500',
    };
    return colors[status] || 'bg-gray-500';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold mb-2">Siparişler</h1>
          <p className="text-gray-400">Tüm teslimat siparişleri</p>
        </div>
        <Link
          href="/"
          className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg transition"
        >
          Dashboard'a Dön
        </Link>
      </div>

      <div className="bg-gray-800 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-700">
            <tr>
              <th className="text-left p-4">Sipariş No</th>
              <th className="text-left p-4">Alış</th>
              <th className="text-left p-4">Teslim</th>
              <th className="text-left p-4">Durum</th>
              <th className="text-left p-4">Mesafe</th>
              <th className="text-left p-4">Fiyat</th>
              <th className="text-left p-4">Tarih</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t border-gray-700 hover:bg-gray-700 transition">
                <td className="p-4 font-mono">{order.orderNumber}</td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-blue-500" />
                    <span className="text-sm">{order.pickupAddress}</span>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-green-500" />
                    <span className="text-sm">{order.deliveryAddress}</span>
                  </div>
                </td>
                <td className="p-4">
                  <span className={`${getStatusColor(order.status)} px-3 py-1 rounded-full text-xs font-semibold`}>
                    {order.status}
                  </span>
                </td>
                <td className="p-4">{order.distance?.toFixed(1)} km</td>
                <td className="p-4 font-bold text-green-500">${order.totalPrice?.toFixed(2)}</td>
                <td className="p-4 text-sm text-gray-400">
                  {new Date(order.createdAt).toLocaleDateString('tr-TR')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {orders.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          Henüz sipariş yok
        </div>
      )}
    </div>
  );
}