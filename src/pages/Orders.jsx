import { useEffect, useState } from 'react'
import API from '../api/axios'

const statusColor = {
  pending: 'bg-yellow-100 text-yellow-600',
  confirmed: 'bg-blue-100 text-blue-600',
  preparing: 'bg-purple-100 text-purple-600',
  delivered: 'bg-green-100 text-green-600',
  cancelled: 'bg-red-100 text-red-600',
}

const Orders = () => {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    API.get('/orders/my').then(({ data }) => setOrders(data))
  }, [])

  const cancelOrder = async (id) => {
    try {
      await API.put(`/orders/${id}/cancel`)
      setOrders(orders.map((o) => o._id === id ? { ...o, status: 'cancelled' } : o))
    } catch (err) {
      alert(err.response?.data?.msg || 'Cannot cancel order')
    }
  }

  if (orders.length === 0) return (
    <div className="text-center py-24 text-gray-400">
      <p className="text-5xl mb-4">📦</p>
      <p className="text-lg">No orders yet</p>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">My Orders</h2>

      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="bg-white rounded-2xl shadow p-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-400">Order ID: {order._id.slice(-6).toUpperCase()}</span>
              <span className={`text-xs px-3 py-1 rounded-full font-medium capitalize ${statusColor[order.status]}`}>
                {order.status}
              </span>
            </div>

            <div className="space-y-1 mb-3">
              {order.items.map((item) => (
                <p key={item._id} className="text-sm text-gray-600">
                  {item.menuItem?.name} × {item.quantity} — ₹{item.price * item.quantity}
                </p>
              ))}
            </div>

            <div className="text-sm text-gray-500 mb-1">📍 {order.deliveryAddress}</div>
            <div className="text-sm text-gray-500 mb-3">📅 {new Date(order.eventDate).toDateString()}</div>

            <div className="flex items-center justify-between">
              <span className="font-bold text-orange-500">Total: ₹{order.totalAmount}</span>
              {order.status === 'pending' && (
                <button
                  onClick={() => cancelOrder(order._id)}
                  className="text-sm text-red-500 border border-red-300 px-4 py-1.5 rounded-full hover:bg-red-50"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders