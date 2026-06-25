import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="bg-orange-500 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <Link to="/" className="text-2xl font-bold tracking-wide">🍽️ CaterEase</Link>

      <div className="flex items-center gap-6 text-sm font-medium">
        <Link to="/menu" className="hover:underline">Menu</Link>

        {!user ? (
          <>
            <Link to="/login" className="hover:underline">Login</Link>
            <Link to="/register" className="bg-white text-orange-500 px-4 py-1.5 rounded-full hover:bg-orange-100">Register</Link>
          </>
        ) : (
          <>
            {user.role === 'admin' ? (
              <Link to="/admin" className="hover:underline">Dashboard</Link>
            ) : (
              <>
                <Link to="/cart" className="hover:underline">Cart</Link>
                <Link to="/orders" className="hover:underline">Orders</Link>
                <Link to="/reservations" className="hover:underline">Reservations</Link>
              </>
            )}
            <span className="text-orange-100">Hi, {user.name}</span>
            <button onClick={handleLogout} className="bg-white text-orange-500 px-4 py-1.5 rounded-full hover:bg-orange-100">
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar