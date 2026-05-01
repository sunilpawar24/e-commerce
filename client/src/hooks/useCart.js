import { useDispatch } from 'react-redux'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { setCart, clearCart as clearCartAction } from '../store/slices/cartSlice'
import { getCart, addToCart, removeFromCart, clearCart as clearCartApi } from '../services/api/cartService'
import { useSelector } from 'react-redux'
import { selectIsAuthenticated } from '../store/slices/authSlice'

export function useCart() {
  const dispatch       = useDispatch()
  const queryClient    = useQueryClient()
  const isAuthenticated = useSelector(selectIsAuthenticated)

  // ── Fetch cart ─────────────────────────────────────────────────────────────
  const { data, isLoading } = useQuery({
    queryKey: ['cart'],
    queryFn:  async () => {
      const res = await getCart()
      dispatch(setCart(res.data))
      return res.data
    },
    enabled: isAuthenticated,
  })

  // ── Add to cart ────────────────────────────────────────────────────────────
  const addMutation = useMutation({
    mutationFn: addToCart,
    onSuccess: (res) => {
      dispatch(setCart(res.data))
      queryClient.invalidateQueries({ queryKey: ['cart'] })
      toast.success('Added to cart!')
    },
    onError: (err) => {
      toast.error(err?.response?.data?.message || 'Failed to add to cart')
    },
  })

  // ── Remove from cart ───────────────────────────────────────────────────────
  const removeMutation = useMutation({
    mutationFn: removeFromCart,
    onSuccess: (res) => {
      dispatch(setCart(res.data))
      queryClient.invalidateQueries({ queryKey: ['cart'] })
      toast.success('Item removed from cart')
    },
    onError: (err) => {
      toast.error(err?.response?.data?.message || 'Failed to remove item')
    },
  })

  // ── Clear entire cart ──────────────────────────────────────────────────────
  const clearMutation = useMutation({
    mutationFn: clearCartApi,
    onSuccess: (res) => {
      dispatch(setCart(res.data))
      queryClient.invalidateQueries({ queryKey: ['cart'] })
      toast.success('Cart cleared!')
    },
    onError: (err) => {
      toast.error(err?.response?.data?.message || 'Failed to clear cart')
    },
  })

  return {
    cart:            data,
    cartLoading:     isLoading,
    addToCart:       addMutation.mutate,
    removeFromCart:  removeMutation.mutate,
    clearCart:       clearMutation.mutate,
    addingToCart:    addMutation.isPending,
    removingFromCart: removeMutation.isPending,
    clearingCart:    clearMutation.isPending,
  }
}
