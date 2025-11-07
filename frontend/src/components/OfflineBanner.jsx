import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

export default function OfflineBanner() {
  const { online } = useContext(CartContext)
  if (online) return null

  return (
    <div className="bg-red-100 text-red-700 text-center py-2 text-sm">
      ⚠️ You’re offline. Changes will sync when back online.
    </div>
  )
}
