import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export function useAdminAuth() {
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('admin_token')
    const user = JSON.parse(localStorage.getItem('admin_user') || 'null')
    if (!token || !user || user.role !== 'admin') {
      navigate('/admin/login', { replace: true })
    }
  }, [navigate])

  const getUser = () => JSON.parse(localStorage.getItem('admin_user') || 'null')
  const getToken = () => localStorage.getItem('admin_token')

  const logout = () => {
    localStorage.removeItem('admin_token')
    localStorage.removeItem('admin_user')
    navigate('/admin/login')
  }

  return { getUser, getToken, logout }
}

export function getAuthHeaders() {
  const token = localStorage.getItem('admin_token')
  return { Authorization: `Bearer ${token}` }
}
