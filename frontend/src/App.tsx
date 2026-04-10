import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Board from './pages/Board'

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const token = localStorage.getItem('token')
  return token ? <>{children}</> : <Navigate to='/login' />
}

function App() {
  return (
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/board' element={
          <PrivateRoute>
            <Board />
          </PrivateRoute>
        } />
        <Route path='*' element={<Navigate to='/login' />} />
      </Routes>
  )
}

export default App