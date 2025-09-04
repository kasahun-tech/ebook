
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/cart';
import { useFavorites } from '../contexts/favorite';
import { FiShoppingCart, FiHeart } from 'react-icons/fi';

const ProductCard = ({ product }) => {
if (!product) return null;
console.log('ProductCard - received product:', product);

   
  const { cartItems, dispatch: cartDispatch } = useCart();
  const { favoriteItems, dispatch: favDispatch } = useFavorites();

  const isInCart = cartItems.some(item => item.id === product.id);
  const isFavorited = favoriteItems.some(item => item.id === product.id);

  const handleCartClick = () => {
    if (!isInCart) {
      cartDispatch({ type: 'ADD_TO_CART', payload: product });
    }
  };

  const handleFavoriteClick = () => {
    if (!isFavorited) {
      favDispatch({ type: 'ADD_TO_FAVORITES', payload: product });
    } else {
      favDispatch({ type: 'REMOVE_FROM_FAVORITES', payload: product.id });
    }
  };

  return (
  <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden flex flex-col justify-between">
  <Link to={`/product/${product.id}`} className="block">
    <div className="w-full h-60 overflow-hidden " >
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-full object-cover object-center transition-transform hover:scale-105"
      />
    </div>
    <div className="p-4">
      <h3 className="text-lg font-bold text-gray-900">{product.title}</h3>
      <p className="text-gray-500 mt-2">${product.price.toFixed(2)}</p>
    </div>
  </Link>

  <div className="flex items-center justify-between p-4 pt-0">
    <button
      onClick={handleCartClick}
      className="flex items-center gap-2 bg-black text-white px-3 py-1 rounded-xl hover:bg-gray-800 transition"
    >
      <FiShoppingCart /> Add
    </button>

    <button
      onClick={handleFavoriteClick}
      className={`p-2 rounded-full border hover:opacity-80 transition ${
        isFavorited ? 'bg-red-500 text-white' : 'text-gray-700'
      }`}
    >
      <FiHeart />
    </button>
  </div>
</div>

  
  );
};

export default ProductCard;
