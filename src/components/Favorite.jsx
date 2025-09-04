// src/pages/Favorites.jsx


import ProductCard from '../components/Data/productCard';
import { useFavorites } from './contexts/favorite';

const FavoritesPage = () => {
const { favoriteItems, dispatch } = useFavorites();


  const handleRemoveFavorite = (id) => {
  dispatch({ type: 'REMOVE_FROM_FAVORITES', payload: id });
};
  return (
    <section className="py-12 px-6">
      <h2 className="text-3xl font-bold text-center mb-6 mt-40">Your Favorites</h2>

      {favoriteItems.length === 0 ? (
        <p className='text-center'>You have no favorite products yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
          {favoriteItems.map((product) => (
            <div key={product.id} className="border rounded p-4 relative">
              <button
                onClick={() => handleRemoveFavorite(product.id)}
                className="absolute top-7 right-7 z-50 text-white bg-slate-400 hover:bg-slate-600 rounded-full px-1"
              >
                ✕
              </button>

              <ProductCard product={product} />

            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default FavoritesPage;
