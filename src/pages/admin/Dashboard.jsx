import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../../api/axios'

const Dashboard = () => {
  const [stats, setStats] = useState({ orders: 0, reservations: 0, menu: 0, revenue: 0 })

  useEffect(() => {
    const fetchStats = async () => {
      const [orders, reservations, menu] = await Promise.all([
        API.get('/orders'),
        API.get('/reservations'),
        API.get('/menu')
      ])
      const revenue = orders.data.reduce((sum, o) => sum + o.totalAmount, 0)
      setStats({
        orders: orders.data.length,
        reservations: reservations.data.length,
        menu: menu.data.length,
        revenue
      })
    }
    fetchStats()
  }, [])

  const cards = [
    { label: 'Total Orders', value: stats.orders, icon: '📦', link: '/admin/orders' },
    { label: 'Reservations', value: stats.reservations, icon: '📅', link: '/admin/reservations' },
    { label: 'Menu Items', value: stats.menu, icon: '🍽️', link: '/admin/menu' },
    { label: 'Total Revenue', value: `₹${stats.revenue}`, icon: '💰', link: '/admin/orders' },
  ]

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-8">Admin Dashboard</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <Link to={card.link} key={card.label}
            className="bg-white rounded-2xl shadow p-6 hover:shadow-md transition text-center">
            <div className="text-4xl mb-3">{card.icon}</div>
            <p className="text-2xl font-bold text-orange-500">{card.value}</p>
            <p className="text-sm text-gray-500 mt-1">{card.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Manage Menu', link: '/admin/menu', icon: '🍱' },
          { label: 'Manage Orders', link: '/admin/orders', icon: '📋' },
          { label: 'Manage Reservations', link: '/admin/reservations', icon: '📅' },
        ].map((item) => (
          <Link to={item.link} key={item.label}
            className="bg-orange-500 text-white rounded-2xl p-5 text-center font-semibold hover:bg-orange-600 transition">
            <div className="text-3xl mb-2">{item.icon}</div>
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Dashboard