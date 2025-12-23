import { useEffect, useState } from 'react'
import axios from 'axios'
import AppointmentForm from '../components/AppointmentForm'
import AIChatBot from '../components/AIChatBot'

export default function PatientDashboard() {
  const [user, setUser] = useState(null)
  const [appointments, setAppointments] = useState([])

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem('user') || 'null')
    setUser(u)
    if (!u) return
    axios.get('/api/appointments', {
      baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:5000',
      headers: { Authorization: `Bearer ${u.token}` },
      params: { patientId: u._id }
    }).then(r => setAppointments(r.data)).catch(() => {})
  }, [])

  if (!user) return <p className="mt-6">Please login</p>

  return (
    <div className="space-y-6 mt-6">
      <h2 className="text-2xl font-semibold">Welcome, {user.name}</h2>
      <AppointmentForm token={user.token} />
      <section>
        <h3 className="text-xl font-semibold mb-2">Your Appointments</h3>
        <div className="grid md:grid-cols-2 gap-3">
          {appointments.map(a => (
            <div key={a._id} className="bg-white p-3 rounded shadow">
              <p><span className="font-medium">Doctor:</span> {a.doctorId?.name || a.doctorId}</p>
              <p><span className="font-medium">Date:</span> {new Date(a.date).toLocaleString()}</p>
              <p><span className="font-medium">Status:</span> {a.status}</p>
            </div>
          ))}
          {appointments.length === 0 && <p className="text-gray-600">No appointments yet</p>}
        </div>
      </section>
      <AIChatBot token={user.token} />
    </div>
  )
}


