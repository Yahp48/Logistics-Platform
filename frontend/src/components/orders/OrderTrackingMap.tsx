interface OrderTrackingMapProps {
  trackingData: any;
}

export default function OrderTrackingMap({ trackingData }: OrderTrackingMapProps) {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="h-[600px] bg-gray-100 flex items-center justify-center relative">
        <div className="text-center">
          <p className="text-gray-600 text-lg">Real-time Map</p>
          <p className="text-gray-400 text-sm mt-2">Mapbox integration coming next</p>
          <div className="mt-4 text-xs text-gray-500">
            <p>Lat: {trackingData.location.lat.toFixed(6)}</p>
            <p>Lng: {trackingData.location.lng.toFixed(6)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}