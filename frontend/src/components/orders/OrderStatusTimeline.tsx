interface OrderStatusTimelineProps {
  trackingData: any;
}

export default function OrderStatusTimeline({ trackingData }: OrderStatusTimelineProps) {
  const statuses = [
    { key: 'pending', label: 'Order Placed', icon: '📦' },
    { key: 'assigned', label: 'Drone Assigned', icon: '🚁' },
    { key: 'picked_up', label: 'Package Picked Up', icon: '📤' },
    { key: 'in_transit', label: 'In Transit', icon: '🛫' },
    { key: 'delivered', label: 'Delivered', icon: '✅' },
  ];

  const currentIndex = statuses.findIndex(s => s.key === trackingData.status);

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Delivery Progress</h3>
      
      <div className="space-y-4">
        {statuses.map((status, index) => {
          const isCompleted = index <= currentIndex;
          const isCurrent = index === currentIndex;
          
          return (
            <div key={status.key} className="flex items-start">
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                isCompleted ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400'
              }`}>
                {isCompleted ? '✓' : index + 1}
              </div>
              
              <div className="ml-4 flex-1">
                <p className={`text-sm font-medium ${
                  isCurrent ? 'text-blue-600' : isCompleted ? 'text-gray-900' : 'text-gray-400'
                }`}>
                  {status.icon} {status.label}
                </p>
                {isCurrent && (
                  <p className="text-xs text-blue-600 mt-1">In progress...</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}