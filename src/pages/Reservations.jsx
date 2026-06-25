import { useEffect, useState } from 'react'
import API from '../api/axios'

const statusColor = {
  pending: 'bg-yellow-100 text-yellow-600',
  confirmed: 'bg-green-100 text-green-600',
  rejected: 'bg-red-100 text-red-600',
  cancelled: 'bg-gray-100 text-gray-500',
}

const Reservations = () => {
  const [reservations, setReservations] = useState([])
  const [form, setForm] = useState({
    eventDate: '', eventTime: '', guestCount: '', venue: '', package: 'basic', specialRequests: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    API.get('/reservations/my').then(({ data }) => setReservations(data))
  }, [])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    try {
      const { data } = await API.post('/reservations', form)
      setReservations([data, ...reservations])
      setSuccess('Reservation booked successfully!')
      setForm({ eventDate: '', eventTime: '', guestCount: '', venue: '', package: 'basic', specialRequests: '' })
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to book reservation')
    }
  }

  const cancelReservation = async (id) => {
    try {
      await API.put(`/reservations/${id}/cancel`)
      setReservations(reservations.map((r) => r._id === id ? { ...r, status: 'cancelled' } : r))
    } catch (err) {
      alert(err.response?.data?.msg || 'Cannot cancel')
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Reservations</h2>

      {/* Booking Form */}
      <div className="bg-white rounded-2xl shadow p-6 mb-10">
        <h3 className="font-bold text-gray-700 mb-4">Book a Catering Slot</h3>

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
        {success && <p className="text-green-500 text-sm mb-3">{success}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              name="eventDate" type="date"
              value={form.eventDate} onChange={handleChange} required
              className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <input
              name="eventTime" placeholder="Event Time (e.g. 6:00 PM)"
              value={form.eventTime} onChange={handleChange} required
              className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <input
              name="guestCount" type="number" placeholder="Number of Guests"
              value={form.guestCount} onChange={handleChange} required
              className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <input
              name="venue" placeholder="Venue / Address"
              value={form.venue} onChange={handleChange} required
              className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <select
            name="package"
            value={form.package} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-400"
          >
            <option value="basic">Basic — ₹500/person</option>
            <option value="standard">Standard — ₹900/person</option>
            <option value="premium">Premium — ₹1500/person</option>
          </select>

          <textarea
            name="specialRequests" placeholder="Special Requests (optional)"
            value={form.specialRequests} onChange={handleChange}
            rows={3}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          <button type="submit" className="w-full bg-orange-500 text-white py-2.5 rounded-lg font-semibold hover:bg-orange-600">
            Book Now
          </button>
        </form>
      </div>

      {/* My Reservations */}
      <h3 className="font-bold text-gray-700 mb-4">My Reservations</h3>

      {reservations.length === 0 ? (
        <p className="text-gray-400 text-center py-10">No reservations yet</p>
      ) : (
        <div className="space-y-4">
          {reservations.map((r) => (
            <div key={r._id} className="bg-white rounded-2xl shadow p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-gray-800 capitalize">{r.package} Package</span>
                <span className={`text-xs px-3 py-1 rounded-full font-medium capitalize ${statusColor[r.status]}`}>
                  {r.status}
                </span>
              </div>

              <div className="text-sm text-gray-500 space-y-1 mb-3">
                <p>📅 {new Date(r.eventDate).toDateString()} at {r.eventTime}</p>
                <p>👥 {r.guestCount} Guests</p>
                <p>📍 {r.venue}</p>
                {r.specialRequests && <p>📝 {r.specialRequests}</p>}
              </div>

              {r.status === 'pending' && (
                <button
                  onClick={() => cancelReservation(r._id)}
                  className="text-sm text-red-500 border border-red-300 px-4 py-1.5 rounded-full hover:bg-red-50"
                >
                  Cancel
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Reservations