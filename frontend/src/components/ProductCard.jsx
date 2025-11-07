export default function ProductCard({ product, onAdd }) {
  return (
    <div className="border rounded-xl p-4 bg-white shadow hover:shadow-lg transition-all duration-200">
      <img src={product.image || '/placeholder.png'} alt={product.name} className="h-40 w-full object-cover rounded" />
      <h3 className="text-lg font-semibold mt-2">{product.name}</h3>
      <p className="text-gray-600">₹{product.price}</p>
      <button
        onClick={() => onAdd(product)}
        className="mt-3 w-full bg-sky-500 text-white py-2 rounded hover:bg-sky-600 transition"
      >
        Add to Cart
      </button>
    </div>
  )
}
