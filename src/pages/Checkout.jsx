import React, { useState, useEffect } from 'react';
import API from '../utils/config';
import { Link } from 'react-router-dom';

const Checkout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [couponCode, setCouponCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Загрузка товаров из корзины
  const fetchCart = async () => {
    try {
      setLoading(true);
      const res = await API.get('/Cart/get-products-from-cart');
      const data = res.data.data[0];
      setCartItems(data.productsInCart || []);
    } catch (err) {
      console.error('Error fetching cart:', err);
      setError('Failed to load cart items.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Подсчёт
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalWithDiscount = subtotal;
  const shipping = 0;

  // Обработчики
  const applyCoupon = () => {
    alert(`Coupon ${couponCode} applied!`);
  };

  const placeOrder = () => {
    alert('Order placed successfully!');
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 dark:bg-slate-900 dark:text-white ${
        isDarkMode ? 'dark bg-black text-white' : 'bg-gray-50 text-gray-900'
      }`}
    >
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-600 dark:text-gray-400 mb-8">
        <span className="hover:text-gray-800 dark:hover:text-gray-200 cursor-pointer">Product</span>
        <span className="mx-2">/</span>
        <span className="hover:text-gray-800 dark:hover:text-gray-200 cursor-pointer">View Cart</span>
        <span className="mx-2">/</span>
        <span className="font-medium">CheckOut</span>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Billing Details */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold mb-6">Billing Details</h2>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="First name"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-red-500"
              />
              <input
                type="text"
                placeholder="Last name"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-red-500"
              />
              <input
                type="text"
                placeholder="Street address"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-red-500"
              />
              <input
                type="text"
                placeholder="Apartment, floor, etc. (optional)"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-red-500"
              />
              <input
                type="text"
                placeholder="Town/City"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-red-500"
              />
              <input
                type="text"
                placeholder="Phone number"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-red-500"
              />
              <input
                type="email"
                placeholder="Email address"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-red-500"
              />
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="save-info"
                  defaultChecked
                  className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                />
                <label htmlFor="save-info" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                  Save this information for faster check-out next time
                </label>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>

            {/* Products */}
            <div className="space-y-3 mb-6">
              {loading ? (
                <p>Loading...</p>
              ) : error ? (
                <p className="text-red-600">{error}</p>
              ) : cartItems.length === 0 ? (
                <p>Cart is empty.</p>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div className="flex items-center">
                      <img
                        src={`http://37.27.29.18:8002/images/${item.product.image}`}
                        alt={item.product.productName}
                        className="h-8 w-8 rounded object-cover"
                      />
                      <span className="ml-2 text-sm">{item.product.productName}</span>
                    </div>
                    <span className="text-sm font-medium">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))
              )}
            </div>

            {/* Prices */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mb-6">
              <div className="flex justify-between text-sm">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between text-lg font-bold mt-2">
                <span>Total:</span>
                <span>${totalWithDiscount.toFixed(2)}</span>
              </div>
            </div>

            {/* Payment Method */}
            <div className="mb-6">
              <div className="flex items-center space-x-4 mb-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="payment"
                    value="bank"
                    checked={paymentMethod === 'bank'}
                    onChange={() => setPaymentMethod('bank')}
                    className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm">Bank</span>
                </label>
                <div className="flex space-x-2 ml-4">
                  
                </div>
              </div>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={paymentMethod === 'cash'}
                  onChange={() => setPaymentMethod('cash')}
                  className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm">Cash on delivery</span>
              </label>
            </div>

            {/* Coupon */}
            <div className="flex gap-2 mb-6">
              <input
                type="text"
                placeholder="Coupon Code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800"
              />
              <button
                onClick={applyCoupon}
                className="px-4 py-2 border border-red-500 text-red-600 dark:text-red-400 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                Apply
              </button>
            </div>

            {/* Place Order */}
            <button
              onClick={placeOrder}
              className="w-full px-6 py-3 bg-red-600 text-white font-medium rounded-md hover:bg-red-700 transition-colors"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>

      {/* Dark Mode Toggle */}
      <div className="fixed bottom-4 right-4">
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-3 bg-gray-200 dark:bg-gray-700 rounded-full shadow-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          {isDarkMode ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
};

export default Checkout;	