import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Users, Package, Truck, Award, Calendar } from 'lucide-react';

const Analytics = () => {
  const monthlyData = [
    { month: 'Jan', meals: 1200, co2: 840, donors: 45 },
    { month: 'Feb', meals: 1450, co2: 1015, donors: 52 },
    { month: 'Mar', meals: 1680, co2: 1176, donors: 58 },
    { month: 'Apr', meals: 1920, co2: 1344, donors: 64 },
    { month: 'May', meals: 2150, co2: 1505, donors: 71 },
    { month: 'Jun', meals: 2380, co2: 1666, donors: 78 },
  ];

  const categoryData = [
    { name: 'Prepared Meals', value: 35, color: '#10B981' },
    { name: 'Fresh Produce', value: 28, color: '#3B82F6' },
    { name: 'Baked Goods', value: 20, color: '#F59E0B' },
    { name: 'Dairy Products', value: 12, color: '#EF4444' },
    { name: 'Other', value: 5, color: '#8B5CF6' },
  ];

  const topDonors = [
    { name: 'Green Garden Restaurant', meals: 245, co2: 171.5 },
    { name: 'Sweet Dreams Bakery', meals: 189, co2: 132.3 },
    { name: 'Community Kitchen', meals: 167, co2: 116.9 },
    { name: 'Fresh Market', meals: 134, co2: 93.8 },
    { name: 'Tony\'s Pizzeria', meals: 98, co2: 68.6 },
  ];

  const topReceivers = [
    { name: 'Hope Shelter', received: 312, people: 156 },
    { name: 'Community Center', received: 278, people: 139 },
    { name: 'Student Food Bank', received: 234, people: 117 },
    { name: 'Local Shelter', received: 198, people: 99 },
    { name: 'Senior Center', received: 156, people: 78 },
  ];

  const stats = [
    {
      name: 'Total Meals Saved',
      value: '12,847',
      change: '+12%',
      changeType: 'positive',
      icon: Package,
      description: 'This month'
    },
    {
      name: 'CO₂ Reduced',
      value: '8,924 kg',
      change: '+15%',
      changeType: 'positive',
      icon: Award,
      description: 'Environmental impact'
    },
    {
      name: 'Active Volunteers',
      value: '234',
      change: '+8%',
      changeType: 'positive',
      icon: Truck,
      description: 'This month'
    },
    {
      name: 'Avg Pickup Time',
      value: '23 min',
      change: '-5%',
      changeType: 'positive',
      icon: TrendingUp,
      description: 'Response time'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
            <p className="text-gray-600">Track impact, performance, and community engagement</p>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat) => (
              <div key={stat.name} className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center">
                  <div className="bg-green-100 rounded-full p-3">
                    <stat.icon className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="ml-4 flex-1">
                    <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                    <div className="flex items-center">
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <span className={`ml-2 text-sm font-medium ${
                        stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {stat.change}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">{stat.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Monthly Trends */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Trends</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="meals" stroke="#10B981" strokeWidth={2} name="Meals Saved" />
                  <Line type="monotone" dataKey="co2" stroke="#3B82F6" strokeWidth={2} name="CO₂ Reduced (kg)" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Food Categories */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Food Categories Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Charts Row 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Top Donors */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Donors This Month</h3>
              <div className="space-y-4">
                {topDonors.map((donor, index) => (
                  <div key={donor.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="bg-green-100 rounded-full w-8 h-8 flex items-center justify-center">
                        <span className="text-sm font-medium text-green-600">#{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{donor.name}</p>
                        <p className="text-sm text-gray-500">{donor.co2} kg CO₂ saved</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{donor.meals}</p>
                      <p className="text-sm text-gray-500">meals</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Receivers */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Receivers This Month</h3>
              <div className="space-y-4">
                {topReceivers.map((receiver, index) => (
                  <div key={receiver.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="bg-blue-100 rounded-full w-8 h-8 flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600">#{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{receiver.name}</p>
                        <p className="text-sm text-gray-500">{receiver.people} people served</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{receiver.received}</p>
                      <p className="text-sm text-gray-500">meals</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="donors" fill="#10B981" name="Active Donors" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Impact Summary */}
          <div className="mt-8 bg-gradient-to-r from-green-600 to-green-700 rounded-lg p-8 text-white">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Environmental Impact</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <p className="text-4xl font-bold text-green-100">12,847</p>
                  <p className="text-green-200">Meals Saved</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-green-100">8,924 kg</p>
                  <p className="text-green-200">CO₂ Emissions Prevented</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-green-100">6,423</p>
                  <p className="text-green-200">People Fed</p>
                </div>
              </div>
              <p className="mt-6 text-green-100 max-w-2xl mx-auto">
                Together, our community has made a significant impact in reducing food waste and fighting hunger. 
                Every meal saved contributes to a more sustainable future.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Analytics;