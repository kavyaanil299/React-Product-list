export default function FilterSort({ setCategory, setSort }) {
  return (
    <div className="flex gap-2">
      <select
        className="border p-2"
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Books">Books</option>
      </select>

      <select
        className="border p-2"
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">Sort</option>
        <option value="low">Price Low</option>
        <option value="high">Price High</option>
        <option value="rating">Rating</option>
      </select>
    </div>
  )
}
