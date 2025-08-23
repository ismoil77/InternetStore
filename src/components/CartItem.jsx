import { useState, useEffect } from "react";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import VisibilityIcon from "@mui/icons-material/Visibility";
import Rating from "@mui/material/Rating";
import { Link } from "react-router-dom";
import API from "../utils/config";
import { toast } from "react-toastify";

export default function ProductCard({
  sale = 0,
  title = "Product Title",
  price = 0,
  img = "https://fama.b-cdn.net/Yuri/Dev/icons/productnotfound.png",
  id = "1",
}) {
  const [isLiked, setIsLiked] = useState(false);

  // Проверяем, есть ли товар в избранном при загрузке
  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    setIsLiked(favorites.some((item) => item.id === id));
  }, [id]);

  const toggleLike = () => {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (isLiked) {
      // Удаляем из избранного
      favorites = favorites.filter((item) => item.id !== id);
      toast.info("Removed from favorites");
    } else {
      // Добавляем в избранное
      favorites.push({ id, title, price, img, sale });
      toast.success("Added to favorites");
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
    setIsLiked(!isLiked);
  };

  return (
    <div className="w-70 dark:bg-gray-800 dark:text-white bg-white rounded-xl hover:scale-105 transition overflow-hidden relative">
      <div className="bg-[#F5F5F5] h-[300px] w-full border border-slate-100 dark:bg-gray-800 dark:text-white dark:border-gray-800">
        <img
          src={`http://37.27.29.18:8002/images/${img}`}
          alt={title}
          className="mx-auto mt-[50px] w-50 h-50 object-cover"
        />
        <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
          -{sale}%
        </div>
        <button
          onClick={async () => {
            try {
              await API.post(`/Cart/add-product-to-cart?id=${id}`);
              toast.success("Added to cart");
            } catch (error) {
              toast.error("Error adding to cart");
              console.error(error);
            }
          }}
          className="w-full bg-black h-[50px] rounded text-white font-bold opacity-0 hover:opacity-100 transition duration-500 ease-in-out"
        >
          ADD TO CART
        </button>
      </div>

      <div className="absolute top-4 right-4 flex flex-col gap-2">
        {/* LIKE */}
        <button
          onClick={toggleLike}
          className={`w-8 h-8 shadow rounded-full flex items-center justify-center hover:shadow-md transition cursor-pointer 
            ${isLiked ? "bg-red-500 text-white" : "bg-white text-black dark:bg-gray-800 dark:text-white"}`}
        >
          <FavoriteBorderIcon />
        </button>

        {/* VIEW */}
        <button className="w-8 h-8 bg-white shadow rounded-full flex items-center justify-center hover:shadow-md transition text-gray-700 dark:bg-gray-800 dark:text-white cursor-pointer">
          <Link to={`product/${id}`}>
            <VisibilityIcon />
          </Link>
        </button>
      </div>

      <div className="p-4 dark:bg-gray-800 dark:text-white">
        <h3 className="text-base font-semibold text-gray-900 dark:text-white">
          {title}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-red-600 font-bold">${price}</span>
          <span className="text-gray-500 line-through text-sm">
            ${price + (price / 100) * sale}
          </span>
        </div>
        <div className="flex items-center mt-2">
          <div className="flex text-yellow-500">
            <Rating
              name="simple-uncontrolled"
              onChange={(event, newValue) => {
                console.log(newValue);
              }}
              defaultValue={2}
            />
          </div>
          <span className="text-gray-500 text-xs ml-1">(88)</span>
        </div>
      </div>
    </div>
  );
}
