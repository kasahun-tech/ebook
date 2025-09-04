import { useState } from "react";
import products from "../../components/Data/products.jsx";
import ProductCard from "../../components/Data/productCard.jsx";

const uniqueValues = (key) => [...new Set(products.map((p) => p[key]))];

const ProductGrid = () => {
  const [filters, setFilters] = useState({
    age: "",
    category: "",
    format: "",
    search: "",
  });

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const filteredProducts = products.filter((product) => {
    const matchesAge = 
      filters.age === "" || product.age === filters.age;
    const matchesCategory =
      filters.category === "" || product.category === filters.category;
    const matchesFormat =
      filters.format === "" || product.format === filters.format;
    const matchesSearch = product.title
      .toLowerCase()
      .includes(filters.search.toLowerCase());

    return matchesAge && matchesCategory && matchesFormat && matchesSearch;
  });

  return (
    <section className="p-6">
      <h1 className="text-2xl font-bold mb-4">Our eBooks Collection</h1>

      {/* Search Bar */}
      <input
        type="text"
        name="search"
        value={filters.search}
        onChange={handleChange}
        placeholder="Search products..."
        className="w-full p-2 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
      />

      {/* Filter Controls */}
      <div className="flex flex-wrap gap-4 mb-6">
        <select
          name="age"
          value={filters.age}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option value="">All Ages</option>
          {uniqueValues("age").map((age) => (
            <option key={age} value={age}>
              {age} years
            </option>
          ))}
        </select>

        <select
          name="category"
          value={filters.category}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option value="">All Categories</option>
          {uniqueValues("category").map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          name="format"
          value={filters.format}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option value="">All Formats</option>
          {uniqueValues("format").map((fmt) => (
            <option key={fmt} value={fmt}>
              {fmt}
            </option>
          ))}
        </select>
        <button
          onClick={() => {
            setFilters({
              age: "",
              category: "",
              format: "",
              search: "",
            });
          }}
          className="border rounded p-2 bg-gray-100 hover:bg-gray-200"
        >
          Reset Filters
        </button>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p>No products match your filters.</p>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;
