import { useState } from 'react'
import axios from 'axios'

export default function AppointmentForm({ token }) {
  const [form, setForm] = useState({ patientId: '', doctorId: '', date: '' })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    try {
      const res = await axios.post('/api/appointments', form, {
        baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:5000',
        headers: { Authorization: `Bearer ${token}` }
      })
      setMessage(`Created appointment ${res.data._id}`)
      setForm({ patientId: '', doctorId: '', date: '' })
    } catch (err) {
      setMessage('Failed to create appointment')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow space-y-3">
      <div>
        <label className="block text-sm font-medium">Patient ID</label>
        <input name="patientId" value={form.patientId} onChange={handleChange} className="mt-1 w-full border rounded p-2" required />
      </div>
      <div>
        <label className="block text-sm font-medium">Doctor ID</label>
        <input name="doctorId" value={form.doctorId} onChange={handleChange} className="mt-1 w-full border rounded p-2" required />
      </div>
      <div>
        <label className="block text-sm font-medium">Date</label>
        <input type="datetime-local" name="date" value={form.date} onChange={handleChange} className="mt-1 w-full border rounded p-2" required />
      </div>
      <button disabled={loading} className="bg-primary-600 text-white px-4 py-2 rounded disabled:opacity-60">{loading ? 'Booking...' : 'Book Appointment'}</button>
      {message && <p className="text-sm text-gray-600">{message}</p>}
    </form>
  )
}


