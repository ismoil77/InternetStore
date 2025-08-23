// CategoryCart.jsx
const CategoryCart = ({ title = 'not Found', image = "./public/Category-CellPhone.svg" }) => {
  return (
    <div className="w-[160px] h-[160px] flex flex-col items-center justify-center rounded-lg border-2 border-gray-500 hover:bg-[#DB4444] hover:text-white transition snap-center shrink-0">
      <img
        className="w-[60px] h-[60px] hover:invert"
        src={'http://37.27.29.18:8002/images/' + image}
        alt={title}
      />
      <h3 className="font-bold text-[16px] mt-3 text-center">{title}</h3>
    </div>
  )
}

export default CategoryCart
