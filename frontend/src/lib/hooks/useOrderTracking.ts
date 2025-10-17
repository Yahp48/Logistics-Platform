import { useEffect, useState } from 'react';
import { useSocket } from './useSocket';

interface TrackingData {
  orderId: string;
  droneId: string;
  location: {
    lat: number;
    lng: number;
    altitude?: number;
  };
  status: string;
  timestamp: string;
  estimatedArrival?: string;
}

export function useOrderTracking(orderId: string | null) {
  const { socket, isConnected } = useSocket();
  const [trackingData, setTrackingData] = useState<TrackingData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!socket || !isConnected || !orderId) return;

    setIsLoading(true);

    socket.emit('order:subscribe', orderId);

    socket.on('order:tracking:update', (data: TrackingData) => {
      setTrackingData(data);
      setIsLoading(false);
    });

    socket.on('order:status:update', (data: any) => {
      setTrackingData((prev) => (prev ? { ...prev, ...data } : null));
    });

    return () => {
      socket.emit('order:unsubscribe', orderId);
      socket.off('order:tracking:update');
      socket.off('order:status:update');
    };
  }, [socket, isConnected, orderId]);

  return {
    trackingData,
    isLoading,
    isConnected,
  };
}