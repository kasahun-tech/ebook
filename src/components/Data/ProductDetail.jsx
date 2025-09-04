// src/pages/ProductDetail.jsx
import { useNavigate, useParams } from 'react-router-dom';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';
import { useCart } from '../contexts/cart';
import { useFavorites } from '../contexts/favorite';
import products from '../Data/products';
import { useState } from 'react';

const ProductDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const product = products.find(item => item.id === parseInt(id));

  const { dispatch: cartDispatch } = useCart();
  const { favoriteItems, dispatch: favDispatch } = useFavorites();

  if (!product) return <p className="text-center py-20 text-xl">Product not found.</p>;

  const previewImages = product.previewImages || [product.image];
  const [selectedImage, setSelectedImage] = useState(previewImages[0]);
  const [showPreview, setShowPreview] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(0);

  const isFavorited = favoriteItems.some(item => item.id === product.id);

  const addToCart = () => cartDispatch({ type: 'ADD_TO_CART', payload: product });

  const handleAddToCart = () => {
    addToCart();
    navigate('/cart');
  };

  const toggleFavorite = () =>
    favDispatch({
      type: isFavorited ? 'REMOVE_FROM_FAVORITES' : 'ADD_TO_FAVORITES',
      payload: isFavorited ? product.id : product,
    });

  const handleNext = () => {
    setPreviewIndex((prev) => (prev + 1) % previewImages.length);
  };

  const handlePrev = () => {
    setPreviewIndex((prev) =>
      prev === 0 ? previewImages.length - 1 : prev - 1
    );
  };

  const openPreview = (index) => {
    setPreviewIndex(index);
    setShowPreview(true);
  };

  return (
    <section className="py-20 px-4 max-w-6xl mx-auto relative">
      {/* PREVIEW OVERLAY (on click) */}
      {showPreview && (
        <div className="fixed inset-0 bg-black bg-opacity-80 backdrop-blur-sm flex items-center justify-center z-50">
          <button
            onClick={() => setShowPreview(false)}
            className="absolute top-8 right-10 text-white text-4xl font-bold hover:opacity-80"
          >
            &times;
          </button>
          <button
            onClick={handlePrev}
            className="absolute left-10 text-white text-4xl font-bold hover:opacity-80"
          >
            ‹
          </button>
          <img
            src={previewImages[previewIndex]}
            alt={`Preview ${previewIndex + 1}`}
            className="max-h-[80vh] object-contain rounded-lg shadow-xl"
          />
          <button
            onClick={handleNext}
            className="absolute right-10 text-white text-4xl font-bold hover:opacity-80"
          >
            ›
          </button>
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-10 items-start">
        {/* RIGHT SIDE - IMAGE */}
        <div className="flex-1 flex flex-col items-center relative">
          <div
            className="bg-gray-100 rounded-xl p-4 w-full h-[500px] flex items-center justify-center relative cursor-pointer"
            onClick={() => openPreview(previewImages.indexOf(selectedImage))}
          >
            <img
              src={selectedImage}
              alt="Main"
              className="h-full object-contain transition duration-300"
            />
          </div>

         <div className='bottom-5 hero-heading absolute !text-2xl animate-pulse cursor-pointer '
           onClick={()=>openPreview(previewImages.indexOf(selectedImage))}>
           Preview

         </div>
        </div>

        {/* LEFT SIDE - PRODUCT DETAILS */}
        <div className="flex-1 space-y-6">
          <h2 className="text-4xl font-bold text-primary">{product.title}</h2>
          <p className="text-lg text-gray-700">
            {product.description || 'Includes PDF and Audio version.'}
          </p>
          <p className="text-3xl text-primary font-bold">
            ${product.price.toFixed(2)}
          </p>

          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-black text-white py-3 rounded-xl hover:opacity-80 flex items-center justify-center gap-2"
            >
              <FiShoppingCart /> Add to Cart
            </button>
            <button
              onClick={toggleFavorite}
              className={`p-3 rounded-xl border flex items-center justify-center ${
                isFavorited
                  ? 'bg-red-600 text-white rounded-full'
                  : 'text-white bg-black rounded-full'
              } hover:opacity-80`}
            >
              <FiHeart />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;
