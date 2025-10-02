'use client';

import { useEffect, useState } from 'react';
import { Package, Drone, TrendingUp, Clock } from 'lucide-react';
import axios from 'axios';
import Link from 'next/link';

function getUser() {
  if (typeof window === 'undefined') return null;
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '/auth/login';
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

export default function Dashboard() {
  const [orderStats, setOrderStats] = useState<any>(null);
  const [droneStats, setDroneStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchStats = async () => {
    try {
      const [orders, drones] = await Promise.all([
        axios.get(`${API_URL}/orders/stats`),
        axios.get(`${API_URL}/drones/stats`),
      ]);
      setOrderStats(orders.data);
      setDroneStats(drones.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }
const [user, setUser] = useState<any>(null);

  useEffect(() => {
    setUser(getUser());
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold mb-2">Otonom Lojistik Ağı</h1>
          <p className="text-gray-400">Drone Delivery Management System</p>
        </div>
        <div className="flex items-center gap-4">
          {user && (
            <div className="text-right">
              <p className="text-sm text-gray-400">Hoş geldin,</p>
              <p className="font-semibold">{user.email}</p>
            </div>
          )}
          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-lg transition"
          >
            Çıkış
          </button>
        </div>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={<Package className="w-8 h-8" />}
          title="Toplam Sipariş"
          value={orderStats?.total || 0}
          color="bg-blue-500"
        />
        <StatCard
          icon={<Clock className="w-8 h-8" />}
          title="Bekleyen"
          value={orderStats?.pending || 0}
          color="bg-yellow-500"
        />
        <StatCard
          icon={<Drone className="w-8 h-8" />}
          title="Toplam Drone"
          value={droneStats?.total || 0}
          color="bg-green-500"
        />
        <StatCard
          icon={<TrendingUp className="w-8 h-8" />}
          title="Başarı Oranı"
          value={`${orderStats?.successRate || 0}%`}
          color="bg-purple-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Sipariş Durumu</h2>
          <div className="space-y-3">
            <StatusRow label="Bekleyen" value={orderStats?.pending || 0} color="yellow" />
            <StatusRow label="Teslim Edilen" value={orderStats?.delivered || 0} color="green" />
            <StatusRow label="İşlemde" value={orderStats?.inProgress || 0} color="blue" />
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Drone Durumu</h2>
          <div className="space-y-3">
            <StatusRow label="Aktif" value={droneStats?.active || 0} color="green" />
            <StatusRow label="Şarjda" value={droneStats?.charging || 0} color="yellow" />
            <StatusRow label="Bakımda" value={droneStats?.maintenance || 0} color="orange" />
            <StatusRow label="Offline" value={droneStats?.offline || 0} color="red" />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, color }: any) {
  return (
    <div className="bg-gray-800 rounded-lg p-6 flex items-center space-x-4">
      <div className={`${color} p-3 rounded-lg`}>{icon}</div>
      <div>
        <p className="text-gray-400 text-sm">{title}</p>
        <p className="text-3xl font-bold">{value}</p>
      </div>
    </div>
  );
}

function StatusRow({ label, value, color }: any) {
  const colors = {
    green: 'bg-green-500',
    yellow: 'bg-yellow-500',
    blue: 'bg-blue-500',
    orange: 'bg-orange-500',
    red: 'bg-red-500',
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className={`w-3 h-3 rounded-full ${colors[color as keyof typeof colors]}`}></div>
        <span>{label}</span>
      </div>
      <span className="font-bold text-xl">{value}</span>
	<div className="mt-8 flex gap-4">
        <Link
          href="/orders"
          className="bg-blue-500 hover:bg-blue-600 px-8 py-4 rounded-lg transition font-semibold text-lg"
        >
          Siparişleri Gör
        </Link>
        <Link
          href="/drones"
          className="bg-green-500 hover:bg-green-600 px-8 py-4 rounded-lg transition font-semibold text-lg"
        >
          Drone Filosunu Gör
        </Link>
<Link
          href="/create-order"
          className="bg-purple-500 hover:bg-purple-600 px-8 py-4 rounded-lg transition font-semibold text-lg"
        >
          + Yeni Sipariş
        </Link>
      </div>
    </div>
  );
}