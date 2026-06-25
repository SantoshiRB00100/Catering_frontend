import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div>
      {/* Hero */}
      <div className="bg-orange-500 text-white py-20 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Delicious Catering For Every Occasion</h1>
        <p className="text-orange-100 text-lg mb-8">Fresh food, seamless booking, unforgettable events</p>
        <div className="flex justify-center gap-4">
          <Link to="/menu" className="bg-white text-orange-500 px-6 py-3 rounded-full font-semibold hover:bg-orange-100">
            Browse Menu
          </Link>
          <Link to="/reservations" className="border border-white px-6 py-3 rounded-full font-semibold hover:bg-orange-600">
            Book Now
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="py-16 px-6 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {[
          { icon: '🍱', title: 'Fresh Menu', desc: 'Wide variety of starters, mains, desserts and beverages' },
          { icon: '📅', title: 'Easy Booking', desc: 'Reserve your catering slot in just a few clicks' },
          { icon: '🚚', title: 'On-Time Delivery', desc: 'We deliver fresh food right to your venue on time' },
        ].map((f) => (
          <div key={f.title} className="bg-white rounded-2xl shadow p-6">
            <div className="text-4xl mb-3">{f.icon}</div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">{f.title}</h3>
            <p className="text-gray-500 text-sm">{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Packages */}
      <div className="bg-orange-50 py-16 px-6">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-10">Our Packages</h2>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'Basic', price: '₹500/person', items: ['5 Starters', '2 Mains', '1 Dessert'] },
            { name: 'Standard', price: '₹900/person', items: ['8 Starters', '4 Mains', '2 Desserts', '2 Beverages'] },
            { name: 'Premium', price: '₹1500/person', items: ['Unlimited Starters', '6 Mains', '4 Desserts', 'Live Counter'] },
          ].map((pkg) => (
            <div key={pkg.name} className="bg-white rounded-2xl shadow p-6 text-center">
              <h3 className="text-xl font-bold text-orange-500 mb-1">{pkg.name}</h3>
              <p className="text-gray-500 text-sm mb-4">{pkg.price}</p>
              <ul className="text-sm text-gray-600 space-y-1 mb-6">
                {pkg.items.map((i) => <li key={i}>✅ {i}</li>)}
              </ul>
              <Link to="/reservations" className="bg-orange-500 text-white px-5 py-2 rounded-full text-sm hover:bg-orange-600">
                Book Now
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home