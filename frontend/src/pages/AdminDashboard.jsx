import { useEffect, useState } from 'react'
import axios from 'axios'

export default function AdminDashboard() {
  const [user, setUser] = useState(null)
  const [doctors, setDoctors] = useState([])
  const [patients, setPatients] = useState([])
  const [newDoctor, setNewDoctor] = useState({ name: '', specialization: '', experience: 0 })
  const [newPatient, setNewPatient] = useState({ name: '', age: 0, gender: 'Other', contact: '' })

  const baseURL = import.meta.env.VITE_API_BASE || 'http://localhost:5000'

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem('user') || 'null')
    setUser(u)
    if (!u) return
    const headers = { Authorization: `Bearer ${u.token}` }
    axios.get('/api/doctors', { baseURL, headers }).then(r => setDoctors(r.data)).catch(() => {})
    axios.get('/api/patients', { baseURL, headers }).then(r => setPatients(r.data)).catch(() => {})
  }, [])

  if (!user) return <p className="mt-6">Please login</p>

  const addDoctor = async (e) => {
    e.preventDefault()
    const headers = { Authorization: `Bearer ${user.token}` }
    const res = await axios.post('/api/doctors', newDoctor, { baseURL, headers })
    setDoctors([res.data, ...doctors])
    setNewDoctor({ name: '', specialization: '', experience: 0 })
  }

  const addPatient = async (e) => {
    e.preventDefault()
    const headers = { Authorization: `Bearer ${user.token}` }
    const res = await axios.post('/api/patients', newPatient, { baseURL, headers })
    setPatients([res.data, ...patients])
    setNewPatient({ name: '', age: 0, gender: 'Other', contact: '' })
  }

  return (
    <div className="space-y-8 mt-6">
      <h2 className="text-2xl font-semibold">Admin Dashboard</h2>
      <section className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-lg font-semibold mb-2">Add Doctor</h3>
          <form onSubmit={addDoctor} className="space-y-2">
            <input className="w-full border rounded p-2" placeholder="Name" value={newDoctor.name} onChange={(e)=>setNewDoctor({...newDoctor,name:e.target.value})} required />
            <input className="w-full border rounded p-2" placeholder="Specialization" value={newDoctor.specialization} onChange={(e)=>setNewDoctor({...newDoctor,specialization:e.target.value})} required />
            <input type="number" className="w-full border rounded p-2" placeholder="Experience (years)" value={newDoctor.experience} onChange={(e)=>setNewDoctor({...newDoctor,experience:Number(e.target.value)})} required />
            <button className="bg-primary-600 text-white px-4 py-2 rounded">Add Doctor</button>
          </form>
          <ul className="mt-3 space-y-2">
            {doctors.map(d => <li key={d._id} className="border rounded p-2">{d.name} — {d.specialization} ({d.experience}y)</li>)}
          </ul>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-lg font-semibold mb-2">Add Patient</h3>
          <form onSubmit={addPatient} className="space-y-2">
            <input className="w-full border rounded p-2" placeholder="Name" value={newPatient.name} onChange={(e)=>setNewPatient({...newPatient,name:e.target.value})} required />
            <input type="number" className="w-full border rounded p-2" placeholder="Age" value={newPatient.age} onChange={(e)=>setNewPatient({...newPatient,age:Number(e.target.value)})} required />
            <select className="w-full border rounded p-2" value={newPatient.gender} onChange={(e)=>setNewPatient({...newPatient,gender:e.target.value})}>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
            <input className="w-full border rounded p-2" placeholder="Contact" value={newPatient.contact} onChange={(e)=>setNewPatient({...newPatient,contact:e.target.value})} required />
            <button className="bg-primary-600 text-white px-4 py-2 rounded">Add Patient</button>
          </form>
          <ul className="mt-3 space-y-2">
            {patients.map(p => <li key={p._id} className="border rounded p-2">{p.name} — {p.gender} ({p.age})</li>)}
          </ul>
        </div>
      </section>
    </div>
  )
}


