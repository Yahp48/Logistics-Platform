'use client';

import { use } from 'react';
import { useOrderTracking } from '@/lib/hooks/useOrderTracking';
import OrderTrackingMap from '@/components/orders/OrderTrackingMap';
import OrderStatusTimeline from '@/components/orders/OrderStatusTimeline';
import OrderDetails from '@/components/orders/OrderDetails';

export default function OrderDetailPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = use(params);
  const { trackingData, isLoading, isConnected } = useOrderTracking(id);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading order details...</p>
        </div>
      </div>
    );
  }

  if (!trackingData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">Order not found</h2>
          <p className="mt-2 text-gray-600">Unable to load tracking data</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Order #{id.slice(0, 8)}</h1>
            <p className="mt-1 text-sm text-gray-500">
              {isConnected ? (
                <span className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                  Live tracking active
                </span>
              ) : (
                <span className="flex items-center">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                  Connecting...
                </span>
              )}
            </p>
          </div>
          <div className="text-right">
            <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
              trackingData.status === 'delivered' ? 'bg-green-100 text-green-800' :
              trackingData.status === 'in_transit' ? 'bg-blue-100 text-blue-800' :
              trackingData.status === 'picked_up' ? 'bg-yellow-100 text-yellow-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {trackingData.status.replace('_', ' ').toUpperCase()}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <OrderTrackingMap trackingData={trackingData} />
          </div>
          
          <div className="space-y-6">
            <OrderStatusTimeline trackingData={trackingData} />
            <OrderDetails trackingData={trackingData} />
          </div>
        </div>
      </div>
    </div>
  );
}