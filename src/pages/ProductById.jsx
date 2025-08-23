import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import API from '../utils/config'

const ProductById = () => {
  const { id } = useParams();
  console.log(id);
   // Получаем id из URL: /product/580
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  // Загрузка продукта
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await API.get(`/Product/get-product-by-id?id=${id}`);

        setProduct(res.data.data);
      } catch (err) {
        console.error('Error fetching product:', err);
        setError('Product not found');
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  // Если нет данных — показываем загрузку или ошибку
  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (error) return <div className="min-h-screen flex items-center justify-center text-red-600">{error}</div>;

  const images = product?.images?.map(img => img.images) || [];
  const imageUrl = images[0] ? `http://37.27.29.18:8002/images/${images[0]}` : '/fallback-image.jpg'; 

  const colors = [
    { name: 'White', value: 'white', bg: 'bg-gray-100' },
    { name: 'Black', value: 'black', bg: 'bg-gray-900' },
    { name: 'Blue', value: 'blue', bg: 'bg-blue-500' },
  ];

  const selectedColor = colors.find(c => c.value === product.color) || colors[0];

  return (
    <div className="min-h-screen bg-gray-50  py-8 px-4 sm:px-6 lg:px-8 dark:text-white dark:bg-slate-900">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-600 mb-6 dark:text-white dark:bg-slate-900">
        <span className="hover:text-gray-800 cursor-pointer dark:text-white dark:bg-slate-900">Account</span>
        <span className="mx-2">/</span>
        <span className="hover:text-gray-800 cursor-pointer dark:text-white dark:bg-slate-900">Gaming</span>
        <span className="mx-2">/</span>
        <span className="font-medium dark:text-white dark:bg-slate-900">{product.productName}</span>
      </nav>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Image Gallery */}
        <div className="space-y-4">
          {/* Thumbnail Grid */}
         
          {/* Main Image */}
          <div className="aspect-[4/3] rounded-xl overflow-hidden border border-gray-200 dark:text-white dark:bg-slate-900">
            <img
              src={imageUrl}
              alt={product.productName}
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white dark:bg-slate-900">{product.productName}</h1>
            <div className="flex items-center mt-2 space-x-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${i < 4 ? 'fill-current' : 'text-gray-300'}`}
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.12a1 1 0 00-.363 1.118l1.519 4.674c.3.921-.755 1.688-1.54 1.118l-3.976-2.12a1 1 0 00-1.175 0l-3.976 2.12c-.784.57-1.838-.197-1.539-1.118l1.519-4.674a1 1 0 00-.363-1.118l-3.976-2.12c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-gray-600">(180 Reviews)</span>
              <span className="ml-2 text-green-600 text-sm font-medium">In Stock</span>
            </div>
          </div>

          {/* Price */}
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white dark:bg-slate-900">
              ${(product.discountPrice > 0 ? product.discountPrice : product.price).toFixed(2)}
            </p>
            {product.hasDiscount && (
              <p className="text-gray-500 line-through text-lg dark:text-white dark:bg-slate-900">${product.price.toFixed(2)}</p>
            )}
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm leading-relaxed dark:text-white dark:bg-slate-900">{product.description}</p>

          {/* Brand & Color */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-white dark:bg-slate-900">Brand</label>
              <p className="text-gray-900 dark:text-white dark:bg-slate-900">{product.brand}</p>
            </div>
            <div>
              <label className="block text-sm font-medium dark:text-white dark:bg-slate-900 text-gray-700 mb-1">Color</label>
              <div className="flex items-center space-x-2">
                <div className={`w-6 h-6 rounded-full ${selectedColor.bg} border-2 border-gray-300 dark:text-white dark:bg-slate-900`}></div>
                <span className="text-gray-700 dark:text-white dark:bg-slate-900">{selectedColor.name}</span>
              </div>
            </div>
          </div>

          {/* Size */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Size:</label>
            <div className="flex flex-wrap gap-2 dark:text-white dark:bg-slate-900">
              {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                <button
                  key={size}
                  className="dark:text-white dark:bg-slate-900 px-4 py-1 text-sm font-medium rounded-md bg-white border border-gray-300 hover:bg-gray-50"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity and Buy */}
          <div className="flex items-center space-x-3 dark:text-white dark:bg-slate-900">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-10 flex items-center justify-center rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 dark:text-white dark:bg-slate-900"
            >
              -
            </button>
            <span className="w-12 text-center font-medium">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-10 h-10 flex items-center justify-center rounded-md border border-gray-300 dark:text-white dark:bg-slate-900 text-gray-700 hover:bg-gray-50"
            >
              +
            </button>
            <button
              className="px-6 py-2 bg-red-500 text-white font-medium rounded-md hover:bg-red-600  transition-colors"
            >
              Buy Now
            </button>
            <button
              className="p-2 text-gray-500 hover:text-red-500 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>

          {/* Delivery Info */}
          <div className="space-y-3">
            <div className="flex items-start p-4 border border-gray-200 rounded-lg">
              <svg className="w-6 h-6 text-gray-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <div className="ml-3">
                <p className="font-medium text-gray-900 dark:text-white dark:bg-slate-900">Free Delivery</p>
                <p className="text-sm text-gray-600">Enter your postal code for Delivery Availability</p>
              </div>
            </div>

            <div className="flex items-start p-4 border border-gray-200 rounded-lg">
              <svg className="w-6 h-6 text-gray-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <div className="ml-3">
                <p className="font-medium text-gray-900 dark:text-white dark:bg-slate-900">Return Delivery</p>
                <p className="text-sm text-gray-600">Free 30 Days Delivery Returns Details</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductById;