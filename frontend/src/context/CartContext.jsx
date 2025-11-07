import { createContext, useEffect, useState } from 'react'

export const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([])
  const [online, setOnline] = useState(navigator.onLine)

  const addToCart = (item) => setCart((prev) => [...prev, item])
  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.id !== id))

  useEffect(() => {
    const handleOnline = () => setOnline(true)
    const handleOffline = () => setOnline(false)
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, online }}>
      {children}
    </CartContext.Provider>
  )
}
