import { useState } from 'react'
import axios from 'axios'

export default function AIChatBot({ token }) {
  const [question, setQuestion] = useState('')
  const [reply, setReply] = useState('')
  const [loading, setLoading] = useState(false)

  const ask = async (e) => {
    e.preventDefault()
    if (!question.trim()) return
    setLoading(true)
    setReply('')
    try {
      const res = await axios.post('/api/ai/ask', { question }, {
        baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:5000',
        headers: { Authorization: `Bearer ${token}` }
      })
      setReply(res.data.reply)
    } catch (err) {
      setReply('AI service failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="text-lg font-semibold mb-2">SmartHealth AI Assistant</h3>
      <form onSubmit={ask} className="flex gap-2">
        <input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Describe your symptoms or ask a question" className="flex-1 border rounded p-2" />
        <button className="bg-primary-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? 'Asking...' : 'Ask'}</button>
      </form>
      {reply && (
        <div className="mt-3 p-3 border rounded bg-primary-50 text-gray-800 whitespace-pre-wrap">{reply}</div>
      )}
    </div>
  )
}


