import { useEffect, useState } from 'react'
import API from '../../api/axios'

const empty = { name: '', description: '', price: '', category: 'starter', isAvailable: true }

const ManageMenu = () => {
  const [items, setItems] = useState([])
  const [form, setForm] = useState(empty)
  const [editId, setEditId] = useState(null)
  const [imageFile, setImageFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    API.get('/menu').then(({ data }) => setItems(data))
  }, [])

  const handleChange = (e) => {
    const val = e.target.name === 'isAvailable' ? e.target.value === 'true' : e.target.value
    setForm({ ...form, [e.target.name]: val })
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    setImageFile(file)
    setPreview(URL.createObjectURL(file))
  }

  const uploadImage = async () => {
    if (!imageFile) return null
    const formData = new FormData()
    formData.append('image', imageFile)
    const { data } = await API.post('/menu/upload', formData)
    return data.imageUrl
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const imageUrl = await uploadImage()
      const payload = imageUrl ? { ...form, image: imageUrl } : form

      if (editId) {
        const { data } = await API.put(`/menu/${editId}`, payload)
        setItems(items.map((i) => i._id === editId ? data : i))
        setEditId(null)
      } else {
        const { data } = await API.post('/menu', payload)
        setItems([data, ...items])
      }
      setForm(empty)
      setImageFile(null)
      setPreview(null)
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed')
    }
  }

  const handleEdit = (item) => {
    setForm({ name: item.name, description: item.description, price: item.price, category: item.category, isAvailable: item.isAvailable })
    setPreview(item.image || null)
    setEditId(item._id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this item?')) return
    await API.delete(`/menu/${id}`)
    setItems(items.filter((i) => i._id !== id))
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Manage Menu</h2>

      {/* Form */}
      <div className="bg-white rounded-2xl shadow p-6 mb-10">
        <h3 className="font-bold text-gray-700 mb-4">{editId ? 'Edit Item' : 'Add New Item'}</h3>
        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input name="name" placeholder="Item Name" value={form.name} onChange={handleChange} required
              className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-400" />
            <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} required
              className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-400" />
          </div>

          <input name="description" placeholder="Description" value={form.description} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-400" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <select name="category" value={form.category} onChange={handleChange}
              className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-400">
              {['starter', 'main', 'dessert', 'beverage'].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select name="isAvailable" value={form.isAvailable} onChange={handleChange}
              className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-400">
              <option value="true">Available</option>
              <option value="false">Unavailable</option>
            </select>
          </div>

          {/* Image Upload */}
          <div className="border-2 border-dashed border-orange-300 rounded-xl p-4 text-center">
            {preview ? (
              <div className="relative">
                <img src={preview} alt="preview" className="h-40 mx-auto rounded-lg object-cover" />
                <button type="button" onClick={() => { setPreview(null); setImageFile(null) }}
                  className="mt-2 text-sm text-red-500 hover:underline">Remove</button>
              </div>
            ) : (
              <label className="cursor-pointer">
                <p className="text-gray-400 text-sm mb-2">Click to upload food image</p>
                <p className="text-orange-400 text-xs">JPG, PNG, WEBP</p>
                <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              </label>
            )}
          </div>

          <div className="flex gap-3">
            <button type="submit" className="bg-orange-500 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-orange-600">
              {editId ? 'Update Item' : 'Add Item'}
            </button>
            {editId && (
              <button type="button" onClick={() => { setEditId(null); setForm(empty); setPreview(null) }}
                className="border border-gray-300 px-6 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Items Table */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-orange-50 text-gray-600">
            <tr>
              {['Image', 'Name', 'Category', 'Price', 'Status', 'Actions'].map((h) => (
                <th key={h} className="text-left px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item._id} className="border-t border-gray-100 hover:bg-gray-50">
                <td className="px-4 py-3">
                  {item.image
                    ? <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                    : <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-xl">🍽️</div>
                  }
                </td>
                <td className="px-4 py-3 font-medium">{item.name}</td>
                <td className="px-4 py-3 capitalize">{item.category}</td>
                <td className="px-4 py-3">₹{item.price}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs ${item.isAvailable ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'}`}>
                    {item.isAvailable ? 'Available' : 'Unavailable'}
                  </span>
                </td>
                <td className="px-4 py-3 flex gap-2 pt-5">
                  <button onClick={() => handleEdit(item)} className="text-blue-500 hover:underline">Edit</button>
                  <button onClick={() => handleDelete(item._id)} className="text-red-500 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ManageMenu