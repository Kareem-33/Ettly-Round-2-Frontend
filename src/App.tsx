import { Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import RegisterPage from './pages/RegisterPage'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'
import useUserStore from './stores/user.store'
import { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import useCalculationStore from './stores/calculation.store'

const App = () => {
  const {user, getProfile} = useUserStore();
  const {getCalculations} = useCalculationStore();

  useEffect(() => {
    getProfile();
    getCalculations();
  }, []);

  return (
    <div className='w-1/2 mx-auto py-10'>
      <Toaster
        position="top-center"
        reverseOrder={false}
      />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/register" element={user ? <Navigate to="/" /> : <RegisterPage />} />
        <Route path="/login" element={user ? <Navigate to="/" /> : <LoginPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  )
}

export default App