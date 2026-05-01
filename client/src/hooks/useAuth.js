import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { setCredentials, clearCredentials } from '../store/slices/authSlice'
import { clearCart } from '../store/slices/cartSlice'
import { clearWishlist } from '../store/slices/wishlistSlice'
import { loginUser, registerUser, logoutUser } from '../services/api/authService'

export function useAuth() {
  const dispatch     = useDispatch()
  const navigate     = useNavigate()
  const queryClient  = useQueryClient()
  const { user, isAuthenticated } = useSelector((s) => s.auth)

  // ── Login ──────────────────────────────────────────────────────────────────
  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (res) => {
      const { token, user } = res.data
      dispatch(setCredentials({ user, token }))
      toast.success(`Welcome back, ${user.username}!`)
      navigate('/')
    },
    onError: (err) => {
      toast.error(err?.response?.data?.message || 'Login failed')
    },
  })

  // ── Register ───────────────────────────────────────────────────────────────
  const registerMutation = useMutation({
    mutationFn: registerUser,
    onSuccess: (res) => {
      const { token, user } = res.data
      dispatch(setCredentials({ user, token }))
      toast.success('Account created! Welcome aboard 🎉')
      navigate('/')
    },
    onError: (err) => {
      toast.error(err?.response?.data?.message || 'Registration failed')
    },
  })

  // ── Logout ─────────────────────────────────────────────────────────────────
  const logoutMutation = useMutation({
    mutationFn: logoutUser,
    onSettled: () => {
      dispatch(clearCredentials())
      dispatch(clearCart())
      dispatch(clearWishlist())
      queryClient.clear()
      toast.success('Logged out successfully')
      navigate('/login')
    },
  })

  return {
    user,
    isAuthenticated,
    login:    loginMutation.mutate,
    register: registerMutation.mutate,
    logout:   logoutMutation.mutate,
    loginLoading:    loginMutation.isPending,
    registerLoading: registerMutation.isPending,
  }
}
