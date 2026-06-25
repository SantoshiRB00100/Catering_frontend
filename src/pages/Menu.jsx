import { useEffect, useState } from 'react'
import API from '../api/axios'
import MenuCard from '../components/MenuCard'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const categories = ['all', 'starter', 'main', 'dessert', 'beverage']

const Menu = () => {
  const [items, setItems] = useState([])
  const [category, setCategory] = useState('all')
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cart') || '[]'))
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchMenu = async () => {
      const { data } = await API.get(category === 'all' ? '/menu' : `/menu?category=${category}`)
      setItems(data)
    }
    fetchMenu()
  }, [category])

  const addToCart = (item) => {
    if (!user) return navigate('/login')
    const existing = cart.find((c) => c._id === item._id)
    const updated = existing
      ? cart.map((c) => c._id === item._id ? { ...c, quantity: c.quantity + 1 } : c)
      : [...cart, { ...item, quantity: 1 }]
    setCart(updated)
    localStorage.setItem('cart', JSON.stringify(updated))
    alert(`${item.name} added to cart!`)
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Our Menu</h2>

      {/* Category Filter */}
      <div className="flex gap-3 mb-8 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize border transition
              ${category === cat ? 'bg-orange-500 text-white border-orange-500' : 'border-gray-300 text-gray-600 hover:border-orange-400'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      {items.length === 0 ? (
        <p className="text-gray-400 text-center py-20">No items found</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <MenuCard key={item._id} item={item} onAddToCart={addToCart} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Menu