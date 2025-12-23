import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'Patient' })
  const [error, setError] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await axios.post('/api/users/register', form, { baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:5000' })
      localStorage.setItem('user', JSON.stringify(res.data))
      navigate('/login')
    } catch (err) {
      setError('Registration failed')
    }
  }

  return (
    <div className="max-w-md mx-auto mt-8">
      <h2 className="text-2xl font-semibold mb-4">Register</h2>
      <form onSubmit={submit} className="bg-white p-4 rounded shadow space-y-3">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input name="name" value={form.name} onChange={handleChange} className="mt-1 w-full border rounded p-2" required />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} className="mt-1 w-full border rounded p-2" required />
        </div>
        <div>
          <label className="block text-sm font-medium">Password</label>
          <input name="password" type="password" value={form.password} onChange={handleChange} className="mt-1 w-full border rounded p-2" required />
        </div>
        <div>
          <label className="block text-sm font-medium">Role</label>
          <select name="role" value={form.role} onChange={handleChange} className="mt-1 w-full border rounded p-2">
            <option>Patient</option>
            <option>Doctor</option>
            <option>Admin</option>
          </select>
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button className="bg-primary-600 text-white px-4 py-2 rounded">Create account</button>
      </form>
    </div>
  )
}


