import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { loginUser } from '../services/api'

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    try {
      setError('')
      setLoading(true)
      const res = await loginUser({ email, password })
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      navigate('/board')
    } catch (err: unknown) {
      setError('Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4'>
      <div className='form-glass w-full max-w-md rounded-[2rem] border border-slate-700 p-8 shadow-[0_40px_120px_rgba(15,23,42,0.45)]'>
        <div className='mb-8 text-center'>
          <p className='text-xs uppercase tracking-[0.35em] text-sky-300/70 mb-2'>Resume AI</p>
          <h1 className='text-3xl font-bold'>Welcome back</h1>
          <p className='mt-2 text-slate-400'>Log in to manage your job applications and AI resume suggestions.</p>
        </div>

        {error && (
          <p className='text-rose-300 text-sm mb-4 text-center'>{error}</p>
        )}

        <input
          type='email'
          placeholder='Email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className='w-full rounded-3xl border border-slate-700 bg-slate-950/90 p-4 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 mb-4'
        />

        <input
          type='password'
          placeholder='Password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className='w-full rounded-3xl border border-slate-700 bg-slate-950/90 p-4 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 mb-6'
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          className='w-full rounded-3xl bg-gradient-to-r from-sky-500 to-violet-500 px-6 py-4 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-50'
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>

        <p className='text-center text-sm mt-5 text-slate-400'>
          Don't have an account?{' '}
          <Link to='/register' className='text-sky-300 hover:text-sky-100'>
            Register
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login