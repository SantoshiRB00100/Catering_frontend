import { useEffect, useState } from 'react'
import API from '../../api/axios'

const statuses = ['pending', 'confirmed', 'preparing', 'delivered', 'cancelled']

const statusColor = {
  pending: 'bg-yellow-100 text-yellow-600',
  confirmed: 'bg-blue-100 text-blue-600',
  preparing: 'bg-purple-100 text-purple-600',
  delivered: 'bg-green-100 text-green-600',
  cancelled: 'bg-red-100 text-red-600',
}

const ManageOrders = () => {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    API.get('/orders').then(({ data }) => setOrders(data))
  }, [])

  const updateStatus = async (id, status) => {
    await API.put(`/orders/${id}/status`, { status })
    setOrders(orders.map((o) => o._id === id ? { ...o, status } : o))
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Manage Orders</h2>

      {orders.length === 0 ? (
        <p className="text-gray-400 text-center py-20">No orders yet</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="bg-white rounded-2xl shadow p-6">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="font-semibold text-gray-800">{order.user?.name}</p>
                  <p className="text-sm text-gray-400">{order.user?.email}</p>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full font-medium capitalize ${statusColor[order.status]}`}>
                  {order.status}
                </span>
              </div>

              <div className="text-sm text-gray-500 space-y-1 mb-3">
                {order.items.map((item) => (
                  <p key={item._id}>{item.menuItem?.name} × {item.quantity} — ₹{item.price * item.quantity}</p>
                ))}
              </div>

              <p className="text-sm text-gray-500 mb-1">📍 {order.deliveryAddress}</p>
              <p className="text-sm text-gray-500 mb-3">📅 {new Date(order.eventDate).toDateString()}</p>

              <div className="flex items-center justify-between">
                <span className="font-bold text-orange-500">₹{order.totalAmount}</span>
                <select
                  value={order.status}
                  onChange={(e) => updateStatus(order._id, e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                >
                  {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ManageOrders