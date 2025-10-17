interface OrderDetailsProps {
  trackingData: any;
}

export default function OrderDetails({ trackingData }: OrderDetailsProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Details</h3>
      
      <div className="space-y-3">
        <div>
          <p className="text-sm text-gray-500">Order ID</p>
          <p className="text-sm font-medium text-gray-900">{trackingData.orderId}</p>
        </div>
        
        <div>
          <p className="text-sm text-gray-500">Drone ID</p>
          <p className="text-sm font-medium text-gray-900">{trackingData.droneId}</p>
        </div>
        
        <div>
          <p className="text-sm text-gray-500">Current Location</p>
          <p className="text-sm font-medium text-gray-900">
            {trackingData.location.lat.toFixed(6)}, {trackingData.location.lng.toFixed(6)}
          </p>
        </div>
        
        {trackingData.location.altitude && (
          <div>
            <p className="text-sm text-gray-500">Altitude</p>
            <p className="text-sm font-medium text-gray-900">{trackingData.location.altitude}m</p>
          </div>
        )}
        
        {trackingData.estimatedArrival && (
          <div>
            <p className="text-sm text-gray-500">Estimated Arrival</p>
            <p className="text-sm font-medium text-gray-900">
              {new Date(trackingData.estimatedArrival).toLocaleTimeString()}
            </p>
          </div>
        )}
        
        <div>
          <p className="text-sm text-gray-500">Last Update</p>
          <p className="text-sm font-medium text-gray-900">
            {new Date(trackingData.timestamp).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}