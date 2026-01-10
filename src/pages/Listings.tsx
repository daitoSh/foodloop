import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FoodListingCard from '../components/FoodListingCard';
import CreateListingForm from '../components/CreateListingForm';
import { Search, Filter, Plus, MapPin } from 'lucide-react';

const Listings = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const listings = [
    {
      id: '1',
      title: 'Fresh Vegetables & Fruits',
      donor: 'Green Garden Restaurant',
      quantity: '15 portions',
      expiryTime: '6:00 PM today',
      location: 'Downtown',
      distance: '0.8 km',
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop',
      status: 'available' as const,
    },
    {
      id: '2',
      title: 'Bakery Items',
      donor: 'Sweet Dreams Bakery',
      quantity: '20 items',
      expiryTime: '8:00 PM today',
      location: 'Midtown',
      distance: '1.2 km',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop',
      status: 'available' as const,
    },
    {
      id: '3',
      title: 'Prepared Meals',
      donor: 'Community Kitchen',
      quantity: '30 meals',
      expiryTime: '7:30 PM today',
      location: 'Eastside',
      distance: '2.1 km',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
      status: 'claimed' as const,
    },
    {
      id: '4',
      title: 'Dairy Products',
      donor: 'Local Grocery Store',
      quantity: '25 items',
      expiryTime: '5:00 PM today',
      location: 'Westside',
      distance: '3.2 km',
      image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=300&fit=crop',
      status: 'available' as const,
    },
    {
      id: '5',
      title: 'Sandwiches & Wraps',
      donor: 'Office Catering',
      quantity: '40 items',
      expiryTime: '4:00 PM today',
      location: 'Business District',
      distance: '1.8 km',
      image: 'https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=400&h=300&fit=crop',
      status: 'expired' as const,
    },
    {
      id: '6',
      title: 'Pizza Slices',
      donor: 'Tony\'s Pizzeria',
      quantity: '12 slices',
      expiryTime: '9:00 PM today',
      location: 'University Area',
      distance: '2.5 km',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop',
      status: 'available' as const,
    },
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'prepared-meals', label: 'Prepared Meals' },
    { value: 'fresh-produce', label: 'Fresh Produce' },
    { value: 'baked-goods', label: 'Baked Goods' },
    { value: 'dairy', label: 'Dairy Products' },
    { value: 'packaged', label: 'Packaged Foods' },
  ];

  const handleClaimFood = (id: string) => {
    console.log('Claiming food with ID:', id);
  };

  const filteredListings = listings.filter(listing => {
    const matchesSearch = listing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.donor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || listing.title.toLowerCase().includes(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  if (showCreateForm) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <button
                onClick={() => setShowCreateForm(false)}
                className="text-green-600 hover:text-green-700 font-medium"
              >
                ← Back to Listings
              </button>
            </div>
            <CreateListingForm />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Food Listings</h1>
              <p className="text-gray-600">Find available food near you or create a new listing</p>
            </div>
            <button
              onClick={() => setShowCreateForm(true)}
              className="mt-4 sm:mt-0 bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center"
            >
              <Plus className="h-5 w-5 mr-2" />
              Create Listing
            </button>
          </div>

          {/* Search and Filters */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search food or donor..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none"
                >
                  {categories.map(category => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Location radius..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Results Summary */}
          <div className="mb-6">
            <p className="text-gray-600">
              Showing {filteredListings.length} of {listings.length} listings
            </p>
          </div>

          {/* Listings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map((listing) => (
              <FoodListingCard
                key={listing.id}
                listing={listing}
                onClaim={handleClaimFood}
              />
            ))}
          </div>

          {filteredListings.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="h-12 w-12 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No listings found</h3>
              <p className="text-gray-600">
                Try adjusting your search criteria or create a new listing.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Listings;