
import ProductCard from '../../components/Data/productCard';
import products from '../Data/products';

const PopularProducts = () => {
  const sortedProducts = [...products].sort((a, b) => b.popularity - a.popularity);

  return (
    <section className="py-12 px-6 bg-black min-h-screen">
      <h2 className="text-3xl font-bold text-center mb-6 text-white">Popular eBooks</h2>
      <div className='flex overflow-x-auto gap-4 pb-4'>
        {sortedProducts.map(product => (
            <div key={product.id} className=' min-w-[250px]'>
          <ProductCard  product={product} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularProducts;
