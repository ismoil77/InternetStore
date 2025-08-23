import React, { useState, useEffect } from "react";
import API from "../utils/config";
import ProductCard from "../components/CartItem";

const Products = () => {
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [products, setProducts] = useState([]);

  // Фильтры
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubCategory, setSelectedSubCategory] = useState("");
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 99999 });

  // Состояния аккордеонов
  const [expandedCategories, setExpandedCategories] = useState(true);
  const [expandedBrands, setExpandedBrands] = useState(true);
  const [expandedPrice, setExpandedPrice] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [catRes, subRes, brandRes] = await Promise.all([
          API.get("/Category/get-categories"),
          API.get("/SubCategory/get-sub-category"),
          API.get("/Brand/get-brands"),
        ]);

        setCategories(catRes.data.data || []);
        setSubCategories(subRes.data.data || []);
        setBrands(brandRes.data.data || []);
        await fetchProducts();
      } catch (err) {
        console.error("Error loading data:", err);
      }
    };

    fetchAllData();
  }, [selectedCategory, selectedSubCategory, selectedBrands, priceRange]);

  const fetchProducts = async () => {
    try {
      const params = {
        UserId: null,
        UserTag: null,
        ProductName: "",
        MinPrice: priceRange.min,
        MaxPrice: priceRange.max,
        BrandIds: selectedBrands.length > 0 ? selectedBrands : null,
        Colors: [],
        CategoryId: selectedCategory
          ? categories.find((c) => c.categoryName === selectedCategory)?.id
          : null,
        SubCategoryId: selectedSubCategory
          ? subCategories.find((s) => s.subCategoryName === selectedSubCategory)
              ?.id
          : null,
        PageNumber: 1,
        PageSize: 10,
      };

      const res = await API.get("/Product/get-products", { params });
      setProducts(res.data.data.products || []);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  const handleBrandChange = (brandId) => {
    setSelectedBrands((prev) =>
      prev.includes(brandId)
        ? prev.filter((id) => id !== brandId)
        : [...prev, brandId]
    );
  };

  const handleReset = () => {
    setSelectedCategory("");
    setSelectedSubCategory("");
    setSelectedBrands([]);
    setPriceRange({ min: 0, max: 99999 });
    fetchProducts();
  };

  return (
    <div className="dark:bg-slate-900 dark:text-white min-h-screen py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h1 className="text-lg font-semibold">
          Home / <span className="text-red-500">Explore Our Products</span>
        </h1>
        <select className="border dark:border-gray-700 rounded-md px-4 py-2 bg-white dark:bg-slate-800 dark:text-white">
          <option value="Popular">Popular</option>
          <option value="Unpopular">Unpopular</option>
        </select>
      </div>

      <section className="flex max-sm:flex-col gap-6">
        {/* Sidebar */}
        <aside className="w-full sm:w-1/4">
          <div className="border dark:border-gray-700 rounded-lg p-4 bg-white dark:bg-slate-800 shadow max-h-[80vh] overflow-y-auto">
            {/* Category */}
            <div className="mb-6">
              <button
                onClick={() => setExpandedCategories(!expandedCategories)}
                className="flex justify-between w-full text-left font-medium"
              >
                Category
                <span className={`transform transition ${expandedCategories ? "rotate-180" : ""}`}>
                  ▼
                </span>
              </button>
              {expandedCategories && (
                <div className="mt-3 space-y-2 text-sm">
                  <p
                    className="cursor-pointer text-red-500"
                    onClick={() => setSelectedCategory("All products")}
                  >
                    All products
                  </p>
                  {categories.map((cat) => (
                    <p
                      key={cat.id}
                      className="cursor-pointer hover:text-red-500"
                      onClick={() => setSelectedCategory(cat.categoryName)}
                    >
                      {cat.categoryName}
                    </p>
                  ))}
                </div>
              )}
            </div>

            {/* Brands */}
            <div className="mb-6">
              <button
                onClick={() => setExpandedBrands(!expandedBrands)}
                className="flex justify-between w-full text-left font-medium"
              >
                Brands
                <span className={`transform transition ${expandedBrands ? "rotate-180" : ""}`}>
                  ▼
                </span>
              </button>
              {expandedBrands && (
                <div className="mt-3 space-y-2 text-sm">
                  {brands.map((brand) => (
                    <label
                      key={brand.id}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand.id)}
                        onChange={() => handleBrandChange(brand.id)}
                        className="accent-red-500"
                      />
                      {brand.brandName}
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <button
                onClick={() => setExpandedPrice(!expandedPrice)}
                className="flex justify-between w-full text-left font-medium"
              >
                Price Range
                <span className={`transform transition ${expandedPrice ? "rotate-180" : ""}`}>
                  ▼
                </span>
              </button>
              {expandedPrice && (
                <div className="mt-3">
                  <input
                    type="range"
                    min="0"
                    max="99999"
                    value={priceRange.max}
                    onChange={(e) =>
                      setPriceRange({ ...priceRange, max: e.target.value })
                    }
                    className="w-full accent-red-500"
                  />
                  <div className="flex justify-between text-xs mt-2">
                    <span>Min: {priceRange.min}</span>
                    <span>Max: {priceRange.max}</span>
                  </div>
                  <button
                    onClick={fetchProducts}
                    className="w-full py-2 mt-3 border border-red-500 text-red-500 rounded-md hover:bg-red-500 hover:text-white transition"
                  >
                    Apply
                  </button>
                  <button
                    onClick={handleReset}
                    className="w-full py-2 mt-2 border rounded-md text-gray-500 hover:bg-gray-200 dark:hover:bg-slate-700 transition"
                  >
                    Reset
                  </button>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                sale={product.discountPrice}
                title={product.productName}
                price={product.price}
                img={product.image}
              />
            ))}
          </div>
        </main>
      </section>
    </div>
  );
};

export default Products;
