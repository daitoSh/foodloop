import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import DashboardStats from '../components/DashboardStats';
import FoodListingCard from '../components/FoodListingCard';
import { Plus, MapPin, Clock, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth0 } from "@auth0/auth0-react";

const Home = () => {
  const { loginWithRedirect } = useAuth0();

  const signupAs = async (role: "donor" | "volunteer") => {
    localStorage.setItem("role", role);
    await loginWithRedirect({
      authorizationParams: {
        screen_hint: "signup",
      },
    });
  };

  const recentListings = [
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
  ];

  const handleClaimFood = (id: string) => {
    console.log('Claiming food with ID:', id);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Reduce Food Waste,<br />Feed Communities
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-green-100 max-w-3xl mx-auto">
              Connect food donors with those in need.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/listings"
                className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100"
              >
                Find Food Near You
              </Link>

              <button
                onClick={() => signupAs("donor")}
                className="bg-green-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-900 flex items-center justify-center"
              >
                <Plus className="h-5 w-5 mr-2" />
                Donate Food
              </button>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4">
            <DashboardStats />
          </div>
        </section>

        {/* How it works */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <Plus className="mx-auto h-8 w-8 text-green-600 mb-2" />
              <h3 className="font-semibold">Post Food</h3>
            </div>
            <div>
              <MapPin className="mx-auto h-8 w-8 text-green-600 mb-2" />
              <h3 className="font-semibold">Find & Claim</h3>
            </div>
            <div>
              <Users className="mx-auto h-8 w-8 text-green-600 mb-2" />
              <h3 className="font-semibold">Volunteer Delivery</h3>
            </div>
          </div>
        </section>

        {/* Recent Listings */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between mb-6">
              <h2 className="text-3xl font-bold">Recent Listings</h2>
              <Link to="/listings" className="text-green-600 flex items-center">
                View All <Clock className="ml-1 h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentListings.map((listing) => (
                <FoodListingCard
                  key={listing.id}
                  listing={listing}
                  onClaim={handleClaimFood}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-green-600 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Make a Difference?</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => signupAs("donor")}
              className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold"
            >
              Sign Up as Donor
            </button>

            <button
              onClick={() => signupAs("volunteer")}
              className="bg-green-700 px-8 py-3 rounded-lg font-semibold"
            >
              Become a Volunteer
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
