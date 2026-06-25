import { useEffect, useState } from 'react'
import API from '../../api/axios'

const statusColor = {
  pending: 'bg-yellow-100 text-yellow-600',
  confirmed: 'bg-green-100 text-green-600',
  rejected: 'bg-red-100 text-red-600',
  cancelled: 'bg-gray-100 text-gray-500',
}

const ManageReservations = () => {
  const [reservations, setReservations] = useState([])

  useEffect(() => {
    API.get('/reservations').then(({ data }) => setReservations(data))
  }, [])

  const updateStatus = async (id, status) => {
    await API.put(`/reservations/${id}/status`, { status })
    setReservations(reservations.map((r) => r._id === id ? { ...r, status } : r))
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Manage Reservations</h2>

      {reservations.length === 0 ? (
        <p className="text-gray-400 text-center py-20">No reservations yet</p>
      ) : (
        <div className="space-y-4">
          {reservations.map((r) => (
            <div key={r._id} className="bg-white rounded-2xl shadow p-6">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="font-semibold text-gray-800">{r.user?.name}</p>
                  <p className="text-sm text-gray-400">{r.user?.email} · {r.user?.phone}</p>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full font-medium capitalize ${statusColor[r.status]}`}>
                  {r.status}
                </span>
              </div>

              <div className="text-sm text-gray-500 space-y-1 mb-4">
                <p>📅 {new Date(r.eventDate).toDateString()} at {r.eventTime}</p>
                <p>👥 {r.guestCount} Guests</p>
                <p>📍 {r.venue}</p>
                <p>📦 {r.package} Package</p>
                {r.specialRequests && <p>📝 {r.specialRequests}</p>}
              </div>

              <div className="flex justify-end gap-3">
                {r.status === 'pending' && (
                  <>
                    <button onClick={() => updateStatus(r._id, 'confirmed')}
                      className="bg-green-500 text-white px-4 py-1.5 rounded-full text-sm hover:bg-green-600">
                      Confirm
                    </button>
                    <button onClick={() => updateStatus(r._id, 'rejected')}
                      className="bg-red-500 text-white px-4 py-1.5 rounded-full text-sm hover:bg-red-600">
                      Reject
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ManageReservations