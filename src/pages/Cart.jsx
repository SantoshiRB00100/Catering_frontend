import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'

const Cart = () => {
  const navigate = useNavigate()
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cart') || '[]'))
  const [form, setForm] = useState({ deliveryAddress: '', eventDate: '', specialRequests: '' })
  const [error, setError] = useState('')

  const updateQty = (id, qty) => {
    if (qty < 1) return remove(id)
    const updated = cart.map((c) => c._id === id ? { ...c, quantity: qty } : c)
    setCart(updated)
    localStorage.setItem('cart', JSON.stringify(updated))
  }

  const remove = (id) => {
    const updated = cart.filter((c) => c._id !== id)
    setCart(updated)
    localStorage.setItem('cart', JSON.stringify(updated))
  }

  const total = cart.reduce((sum, c) => sum + c.price * c.quantity, 0)

  const placeOrder = async () => {
    if (!form.deliveryAddress || !form.eventDate) return setError('Address and event date are required')
    try {
      await API.post('/orders', {
        items: cart.map((c) => ({ menuItem: c._id, quantity: c.quantity, price: c.price })),
        deliveryAddress: form.deliveryAddress,
        eventDate: form.eventDate,
        specialRequests: form.specialRequests
      })
      localStorage.removeItem('cart')
      navigate('/orders')
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to place order')
    }
  }

  if (cart.length === 0) return (
    <div className="text-center py-24 text-gray-400">
      <p className="text-5xl mb-4">🛒</p>
      <p className="text-lg">Your cart is empty</p>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Cart</h2>

      {/* Cart Items */}
      <div className="space-y-4 mb-8">
        {cart.map((item) => (
          <div key={item._id} className="bg-white rounded-2xl shadow p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold text-gray-800">{item.name}</p>
              <p className="text-orange-500 text-sm">₹{item.price} each</p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => updateQty(item._id, item.quantity - 1)} className="w-8 h-8 rounded-full bg-orange-100 text-orange-500 font-bold hover:bg-orange-200">-</button>
              <span className="font-semibold">{item.quantity}</span>
              <button onClick={() => updateQty(item._id, item.quantity + 1)} className="w-8 h-8 rounded-full bg-orange-100 text-orange-500 font-bold hover:bg-orange-200">+</button>
              <button onClick={() => remove(item._id)} className="text-red-400 text-sm ml-2 hover:text-red-600">Remove</button>
            </div>
          </div>
        ))}
      </div>

      {/* Order Details */}
      <div className="bg-white rounded-2xl shadow p-6 space-y-4">
        <h3 className="font-bold text-gray-700">Order Details</h3>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <input
          placeholder="Delivery Address"
          value={form.deliveryAddress}
          onChange={(e) => setForm({ ...form, deliveryAddress: e.target.value })}
          className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        <input
          type="date"
          value={form.eventDate}
          onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
          className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        <textarea
          placeholder="Special Requests (optional)"
          value={form.specialRequests}
          onChange={(e) => setForm({ ...form, specialRequests: e.target.value })}
          className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-400"
          rows={3}
        />

        <div className="flex items-center justify-between pt-2">
          <span className="text-lg font-bold text-gray-800">Total: ₹{total}</span>
          <button onClick={placeOrder} className="bg-orange-500 text-white px-8 py-2.5 rounded-full font-semibold hover:bg-orange-600">
            Place Order
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cart