import { Link } from 'react-router-dom'
import { ShoppingCartIcon } from '@heroicons/react/24/solid'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

export default function Navbar() {
  const { cart, online } = useContext(CartContext)

  return (
    <nav className="bg-sky-600 text-white px-6 py-3 flex justify-between items-center shadow-md">
      <Link to="/" className="text-2xl font-bold">Offline Storefront</Link>

      <div className="flex items-center space-x-4">
        <span className={`text-sm ${online ? 'text-green-200' : 'text-red-300'}`}>
          {online ? 'Online' : 'Offline'}
        </span>

        <Link to="/cart" className="relative">
          <ShoppingCartIcon className="h-7 w-7" />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-xs rounded-full px-1.5">
              {cart.length}
            </span>
          )}
        </Link>
      </div>
    </nav>
  )
}

