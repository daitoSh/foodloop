import React from 'react';
import { Clock, MapPin, User, Package } from 'lucide-react';

interface FoodListing {
  id: string;
  title: string;
  donor: string;
  quantity: string;
  expiryTime: string;
  location: string;
  distance: string;
  image: string;
  status: 'available' | 'claimed' | 'expired';
}

interface FoodListingCardProps {
  listing: FoodListing;
  onClaim?: (id: string) => void;
}

const FoodListingCard: React.FC<FoodListingCardProps> = ({ listing, onClaim }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800';
      case 'claimed':
        return 'bg-yellow-100 text-yellow-800';
      case 'expired':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <img
          src={listing.image}
          alt={listing.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-2 right-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(listing.status)}`}>
            {listing.status.charAt(0).toUpperCase() + listing.status.slice(1)}
          </span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{listing.title}</h3>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <User className="h-4 w-4 mr-2" />
            <span>{listing.donor}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <Package className="h-4 w-4 mr-2" />
            <span>{listing.quantity}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="h-4 w-4 mr-2" />
            <span>Expires: {listing.expiryTime}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="h-4 w-4 mr-2" />
            <span>{listing.location} • {listing.distance}</span>
          </div>
        </div>

        {listing.status === 'available' && onClaim && (
          <button
            onClick={() => onClaim(listing.id)}
            className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors font-medium"
          >
            Claim Food
          </button>
        )}

        {listing.status === 'claimed' && (
          <button
            disabled
            className="w-full bg-gray-300 text-gray-500 py-2 px-4 rounded-md cursor-not-allowed font-medium"
          >
            Already Claimed
          </button>
        )}

        {listing.status === 'expired' && (
          <button
            disabled
            className="w-full bg-red-300 text-red-500 py-2 px-4 rounded-md cursor-not-allowed font-medium"
          >
            Expired
          </button>
        )}
      </div>
    </div>
  );
};

export default FoodListingCard;