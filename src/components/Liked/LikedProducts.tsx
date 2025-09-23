import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Link } from 'react-router-dom';

export const LikedProducts: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const { likedItems } = state;

  const removeLikedItem = (productId: string) => {
    dispatch({
      type: 'TOGGLE_LIKE',
      payload: { id: productId }, // Dispatch action to toggle like and remove the product
    });
  };

  if (likedItems.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">You haven't liked any products yet.</p>
        <Link to="/" className="mt-4 text-amber-600 hover:text-amber-700 font-medium">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Liked Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {likedItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg shadow-sm border border-gray-100 p-4"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-32 w-full object-cover rounded-md mb-4"
            />
            <h3 className="text-sm font-medium text-gray-900 truncate">{item.name}</h3>
            <p className="text-sm font-medium text-gray-900">€{item.price}</p>
            <button
              onClick={() => removeLikedItem(item.id)} // Call removeLikedItem
              className="mt-2 text-red-500 hover:text-red-700 text-sm"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
