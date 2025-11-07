import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

export default function CartPage() {
  const { cart, removeFromCart } = useContext(CartContext)
  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-sky-700 mb-6">Your Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">🛒 Your cart is empty</p>
      ) : (
        <>
          <ul className="space-y-4">
            {cart.map((item) => (
              <li key={item.id} className="flex justify-between bg-white shadow p-4 rounded">
                <span>{item.name} – ₹{item.price}</span>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:underline"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex justify-between items-center border-t pt-4">
            <h3 className="font-bold text-xl">Total: ₹{total}</h3>
            <button className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  )
}
