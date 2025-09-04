// src/pages/CartPage.jsx
import { useCart } from './contexts/cart';
import { FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const CartPage = () => {
  const { cartItems, dispatch } = useCart();

  const increaseQty = (item) => dispatch({ type: 'ADD_TO_CART', payload: item });
  const decreaseQty = (id) => dispatch({ type: 'REMOVE_FROM_CART', payload: id });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="p-6 max-w-4xl mx-auto text-center mt-40">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-text text-center">Your cart is empty.</p>
      ) : (
        <>
          <ul className="space-y-4">
            {cartItems.map((item) => (
              <li key={item.id} className="flex justify-between items-center bg-white rounded-lg shadow p-4">
                <div className="flex items-center gap-4">
                  <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded" />
                  <div>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="text-primary font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button onClick={() => decreaseQty(item.id)} className="p-2 border rounded hover:bg-gray-100">
                    <FiMinus />
                  </button>
                  <span className="w-6 text-center">{item.quantity}</span>
                  <button onClick={() => increaseQty(item)} className="p-2 border rounded hover:bg-gray-100">
                    <FiPlus />
                  </button>
                  <button onClick={() => decreaseQty(item.id)} className="p-2 text-special hover:text-red-500">
                    <FiTrash2 />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex justify-between items-center  mt-6">
            <p className="text-2xl font-bold">Total: ${total.toFixed(2)}</p>
            <button onClick={clearCart} className="bg-special text-white py-2 px-4 rounded hover:opacity-80">
              Clear Cart
            </button>
          </div>
          <div className='w-[200px] '>
          <Link to="/login">
            <button  className="mt-4 bg-black text-white py-2 px-6 rounded hover:opacity-80 w-full">
              Login to Checkout
            </button>
          </Link>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
