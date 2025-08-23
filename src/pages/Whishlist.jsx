import React, { useEffect, useState } from "react";
import ProductCard from '../components/CartItem'

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);

  // Загружаем данные из localStorage
  useEffect(() => {
    const storedWishlist = JSON.parse(localStorage.getItem("favorites")) || [];
    setWishlist(storedWishlist);
  }, []);

  // Удаление товара из wishlist
  const removeFromWishlist = (id) => {
    const updated = wishlist.filter((item) => item.id !== id);
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Wishlist ({wishlist.length})</h2>

      {wishlist.length === 0 ? (
        <p className="text-gray-500">Нет товаров в избранном.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {wishlist.map((item) => (
           <ProductCard
												id={item.id}
												sale={item.sale}
												title={item.title}
												price={item.price}
												img={item.img}
											/>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
