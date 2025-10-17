import { useEffect, useState } from 'react';
import { useSocket } from './useSocket';

interface DroneLocation {
  droneId: string;
  name: string;
  location: {
    lat: number;
    lng: number;
    altitude?: number;
  };
  status: string;
  batteryLevel: number;
  currentOrderId?: string;
}

export function useFleetTracking() {
  const { socket, isConnected } = useSocket();
  const [drones, setDrones] = useState<Map<string, DroneLocation>>(new Map());

  useEffect(() => {
    if (!socket || !isConnected) return;

    socket.emit('fleet:subscribe');

    socket.on('drone:location:update', (data: DroneLocation) => {
      setDrones((prev) => {
        const updated = new Map(prev);
        updated.set(data.droneId, data);
        return updated;
      });
    });

    socket.on('fleet:status:update', (data: DroneLocation) => {
      setDrones((prev) => {
        const updated = new Map(prev);
        updated.set(data.droneId, data);
        return updated;
      });
    });

    return () => {
      socket.off('drone:location:update');
      socket.off('fleet:status:update');
    };
  }, [socket, isConnected]);

  return {
    drones: Array.from(drones.values()),
    isConnected,
  };
}