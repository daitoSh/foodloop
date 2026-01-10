import React from 'react';
import { Users, Package, Truck, Award } from 'lucide-react';

const DashboardStats = () => {
  const stats = [
    {
      name: 'Meals Saved',
      value: '12,847',
      change: '+12%',
      changeType: 'positive',
      icon: Package,
    },
    {
      name: 'Active Donors',
      value: '2,341',
      change: '+8%',
      changeType: 'positive',
      icon: Users,
    },
    {
      name: 'Deliveries Today',
      value: '156',
      change: '+23%',
      changeType: 'positive',
      icon: Truck,
    },
    {
      name: 'CO₂ Saved (kg)',
      value: '8,924',
      change: '+15%',
      changeType: 'positive',
      icon: Award,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((item) => (
        <div
          key={item.name}
          className="relative bg-white pt-5 px-4 pb-12 sm:pt-6 sm:px-6 shadow rounded-lg overflow-hidden"
        >
          <dt>
            <div className="absolute bg-green-500 rounded-md p-3">
              <item.icon className="h-6 w-6 text-white" aria-hidden="true" />
            </div>
            <p className="ml-16 text-sm font-medium text-gray-500 truncate">{item.name}</p>
          </dt>
          <dd className="ml-16 pb-6 flex items-baseline sm:pb-7">
            <p className="text-2xl font-semibold text-gray-900">{item.value}</p>
            <p
              className={`ml-2 flex items-baseline text-sm font-semibold ${
                item.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {item.change}
            </p>
          </dd>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;