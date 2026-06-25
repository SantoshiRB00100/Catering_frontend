const MenuCard = ({ item, onAddToCart }) => {
  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-md transition p-4">
      <div className="bg-orange-100 rounded-xl h-40 flex items-center justify-center text-5xl mb-4 overflow-hidden">
        {item.image
          ? <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
          : <span>{item.category === 'starter' ? '🥗' : item.category === 'main' ? '🍛' : item.category === 'dessert' ? '🍮' : '🥤'}</span>
        }
      </div>
      <span className="text-xs bg-orange-100 text-orange-500 px-2 py-1 rounded-full capitalize">{item.category}</span>
      <h3 className="font-semibold text-gray-800 mt-2">{item.name}</h3>
      <p className="text-gray-400 text-sm mt-1 line-clamp-2">{item.description}</p>
      <div className="flex items-center justify-between mt-4">
        <span className="text-orange-500 font-bold">₹{item.price}</span>
        {onAddToCart && (
          <button
            onClick={() => onAddToCart(item)}
            className="bg-orange-500 text-white text-sm px-4 py-1.5 rounded-full hover:bg-orange-600"
          >
            Add
          </button>
        )}
      </div>
    </div>
  )
}

export default MenuCard