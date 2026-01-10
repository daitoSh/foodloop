import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Truck, Clock, MapPin, CheckCircle, AlertCircle, Camera } from 'lucide-react';

const Tasks = () => {
  const [activeTab, setActiveTab] = useState('assigned');

  const tasks = {
    assigned: [
      {
        id: '1',
        type: 'pickup',
        title: 'Pickup from Green Garden Restaurant',
        description: 'Fresh vegetables and fruits - 15 portions',
        pickup: 'Green Garden Restaurant, Downtown',
        delivery: 'Hope Shelter, Eastside',
        deadline: '6:00 PM today',
        distance: '3.2 km',
        status: 'assigned',
        priority: 'high'
      },
      {
        id: '2',
        type: 'delivery',
        title: 'Deliver to Community Center',
        description: 'Bakery items - 20 pieces',
        pickup: 'Sweet Dreams Bakery, Midtown',
        delivery: 'Community Center, Westside',
        deadline: '8:00 PM today',
        distance: '2.8 km',
        status: 'assigned',
        priority: 'medium'
      }
    ],
    inProgress: [
      {
        id: '3',
        type: 'pickup',
        title: 'Pickup from Tony\'s Pizzeria',
        description: 'Pizza slices - 12 items',
        pickup: 'Tony\'s Pizzeria, University Area',
        delivery: 'Student Food Bank',
        deadline: '9:00 PM today',
        distance: '1.5 km',
        status: 'in-progress',
        priority: 'medium'
      }
    ],
    completed: [
      {
        id: '4',
        type: 'delivery',
        title: 'Delivered to Local Shelter',
        description: 'Prepared meals - 30 portions',
        pickup: 'Community Kitchen, Downtown',
        delivery: 'Local Shelter, Southside',
        deadline: 'Completed at 5:30 PM',
        distance: '4.1 km',
        status: 'completed',
        priority: 'high'
      }
    ]
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'assigned':
        return <Clock className="h-5 w-5 text-blue-500" />;
      case 'in-progress':
        return <Truck className="h-5 w-5 text-orange-500" />;
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const handleAcceptTask = (taskId: string) => {
    console.log('Accepting task:', taskId);
  };

  const handleStartTask = (taskId: string) => {
    console.log('Starting task:', taskId);
  };

  const handleCompleteTask = (taskId: string) => {
    console.log('Completing task:', taskId);
  };

  const renderTaskCard = (task: any) => (
    <div key={task.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          {getStatusIcon(task.status)}
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
            <p className="text-sm text-gray-600">{task.description}</p>
          </div>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
          {task.priority} priority
        </span>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <MapPin className="h-4 w-4 mr-2 text-green-500" />
          <span className="font-medium">Pickup:</span>
          <span className="ml-1">{task.pickup}</span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <MapPin className="h-4 w-4 mr-2 text-blue-500" />
          <span className="font-medium">Delivery:</span>
          <span className="ml-1">{task.delivery}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-2" />
            <span>{task.deadline}</span>
          </div>
          <span className="text-gray-500">{task.distance} total</span>
        </div>
      </div>

      <div className="flex space-x-3">
        {task.status === 'assigned' && (
          <>
            <button
              onClick={() => handleAcceptTask(task.id)}
              className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors font-medium"
            >
              Accept Task
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
              View Route
            </button>
          </>
        )}

        {task.status === 'in-progress' && (
          <>
            <button
              onClick={() => handleCompleteTask(task.id)}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium flex items-center justify-center"
            >
              <Camera className="h-4 w-4 mr-2" />
              Upload Proof
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
              Navigate
            </button>
          </>
        )}

        {task.status === 'completed' && (
          <div className="flex-1 text-center py-2 text-green-600 font-medium">
            ✓ Task Completed
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Volunteer Tasks</h1>
            <p className="text-gray-600">Manage your pickup and delivery assignments</p>
          </div>

          {/* Task Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="bg-blue-100 rounded-full p-3">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Assigned Tasks</p>
                  <p className="text-2xl font-bold text-gray-900">{tasks.assigned.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="bg-orange-100 rounded-full p-3">
                  <Truck className="h-6 w-6 text-orange-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">In Progress</p>
                  <p className="text-2xl font-bold text-gray-900">{tasks.inProgress.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="bg-green-100 rounded-full p-3">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Completed Today</p>
                  <p className="text-2xl font-bold text-gray-900">{tasks.completed.length}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Task Tabs */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                {[
                  { key: 'assigned', label: 'Assigned', count: tasks.assigned.length },
                  { key: 'inProgress', label: 'In Progress', count: tasks.inProgress.length },
                  { key: 'completed', label: 'Completed', count: tasks.completed.length }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.key
                        ? 'border-green-500 text-green-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                ))}
              </nav>
            </div>

            <div className="p-6">
              {tasks[activeTab as keyof typeof tasks].length > 0 ? (
                <div className="space-y-6">
                  {tasks[activeTab as keyof typeof tasks].map(renderTaskCard)}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Truck className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No {activeTab.replace(/([A-Z])/g, ' $1').toLowerCase()} tasks
                  </h3>
                  <p className="text-gray-600">
                    {activeTab === 'assigned' && 'New tasks will appear here when available.'}
                    {activeTab === 'inProgress' && 'Start working on assigned tasks to see them here.'}
                    {activeTab === 'completed' && 'Completed tasks will be shown here.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Tasks;