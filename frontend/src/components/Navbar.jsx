import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-white shadow">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-primary-700 font-bold text-xl">SmartHealth</Link>
        <div className="space-x-4">
          <Link className="text-gray-700 hover:text-primary-700" to="/login">Login</Link>
          <Link className="text-gray-700 hover:text-primary-700" to="/register">Register</Link>
          <Link className="text-gray-700 hover:text-primary-700" to="/patient">Patient</Link>
          <Link className="text-gray-700 hover:text-primary-700" to="/doctor">Doctor</Link>
          <Link className="text-gray-700 hover:text-primary-700" to="/admin">Admin</Link>
        </div>
      </div>
    </nav>
  )
}


