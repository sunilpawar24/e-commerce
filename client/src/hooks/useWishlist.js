import { useDispatch, useSelector } from 'react-redux'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { setWishlist } from '../store/slices/wishlistSlice'
import { addToWishlist, removeFromWishlist, getWishlist } from '../services/api/wishlistService'
import { selectIsAuthenticated } from '../store/slices/authSlice'

export function useWishlist() {
  const dispatch = useDispatch()
  const queryClient = useQueryClient()
  const isAuthenticated = useSelector(selectIsAuthenticated)

  // ── Fetch wishlist ─────────────────────────────────────────────────────────
  const { data, isLoading } = useQuery({
    queryKey: ['wishlist'],
    queryFn: async () => {
      const res = await getWishlist()
      const productIds = res.data?.wishlist?.productIds
        ?.map(p => p.item?.productId?._id || p.item?.productId)
        ?.filter(Boolean) || []
      dispatch(setWishlist(productIds))
      
      return res.data?.wishlist?.productIds
        ?.map(p => p.item?.productId)
        ?.filter(p => p && typeof p === 'object') || []
    },
    enabled: isAuthenticated,
  })

  // ── Add to wishlist ────────────────────────────────────────────────────────
  const addMutation = useMutation({
    mutationFn: addToWishlist,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wishlist'] })
      toast.success('Added to wishlist')
    },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed to add to wishlist'),
  })

  // ── Remove from wishlist ───────────────────────────────────────────────────
  const removeMutation = useMutation({
    mutationFn: removeFromWishlist,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wishlist'] })
      toast.success('Removed from wishlist')
    },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed to remove from wishlist'),
  })

  return {
    wishlistProducts: data || [],
    isLoading,
    addToWishlist: addMutation.mutate,
    removeFromWishlist: removeMutation.mutate,
    isAdding: addMutation.isPending,
    isRemoving: removeMutation.isPending,
  }
}
