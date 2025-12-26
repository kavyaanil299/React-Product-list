export default function ProductCard({ product }) {
  return (
    <div className="border p-4 rounded shadow">
      <img src={product.image} alt="" className="w-full mb-2" />
      <h2 className="font-bold">{product.name}</h2>
      <p>₹ {product.price}</p>
      <p>{product.category}</p>
      <p>⭐ {product.rating}</p>

      <button
        className="bg-green-600 text-white px-3 py-1 mt-2"
        onClick={() => console.log(product.name)}
      >
        Add to Cart
      </button>
    </div>
  )
}
