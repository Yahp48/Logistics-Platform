'use client';

import { useEffect, useState } from 'react';
import { Drone } from 'lucide-react';
import axios from 'axios';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export default function DronesPage() {
  const [drones, setDrones] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDrones();
    const interval = setInterval(fetchDrones, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchDrones = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/v1/drones`);
      setDrones(response.data.data || response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching drones:', error);
      setError('Failed to load drones');
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    const colors: any = {
      ACTIVE: 'bg-green-500',
      CHARGING: 'bg-yellow-500',
      MAINTENANCE: 'bg-orange-500',
      OFFLINE: 'bg-red-500',
    };
    return colors[status] || 'bg-gray-500';
  };

  const getBatteryColor = (level: number) => {
    if (level > 60) return 'bg-green-500';
    if (level > 30) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading drones...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold mb-2">Drone Filosu</h1>
          <p className="text-gray-400">Tüm drone'lar ve durumları</p>
        </div>
        <Link
          href="/"
          className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg transition"
        >
          Dashboard'a Dön
        </Link>
      </div>

      {error && (
        <div className="bg-red-500 text-white p-4 rounded-lg mb-4">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {drones.map((drone) => (
          <div key={drone.id} className="bg-gray-800 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <Drone className="w-6 h-6 text-blue-500" />
                <div>
                  <h3 className="font-bold">{drone.name}</h3>
                  <p className="text-xs text-gray-400">{drone.model || 'Standard'}</p>
                </div>
              </div>
              <span className={`${getStatusColor(drone.status)} px-2 py-1 rounded-full text-xs font-semibold`}>
                {drone.status}
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Batarya</span>
                  <span className="font-medium">{drone.batteryLevel}%</span>
                </div>
                <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${getBatteryColor(drone.batteryLevel)}`}
                    style={{ width: `${drone.batteryLevel}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Teslimat</span>
                <span className="font-medium">{drone.totalDeliveries || 0}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Mesafe</span>
                <span className="font-medium">{drone.totalDistanceKm?.toFixed(1) || '0.0'} km</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Max Yük</span>
                <span className="font-medium">{drone.maxPayloadKg} kg</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Max Menzil</span>
                <span className="font-medium">{drone.maxRangeKm} km</span>
              </div>

              {drone.currentOrderId && (
                <div className="mt-3 p-2 bg-blue-900 bg-opacity-20 rounded">
                  <p className="text-xs text-blue-400 font-medium">Aktif Sipariş Var</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {drones.length === 0 && !error && (
        <div className="text-center py-12 text-gray-500">
          Henüz drone eklenmemiş. Drone eklemek için admin panelini kullanın.
        </div>
      )}
    </div>
  );
}