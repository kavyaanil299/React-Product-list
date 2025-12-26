import { useState } from 'react'
import products from './data/products.js'
import Navbar from './components/Navbar.jsx'
import SearchBar from './components/Searchbar.jsx'
import FilterSort from './components/FilterSort.jsx'
import ProductCard from './components/ProductCard.jsx'

function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('')

  let list = products
    .filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter(p =>
      category === 'All' ? true : p.category === category
    )

  if (sort === 'low') list.sort((a, b) => a.price - b.price)
  if (sort === 'high') list.sort((a, b) => b.price - a.price)
  if (sort === 'rating') list.sort((a, b) => b.rating - a.rating)

  return (
    <>
      <Navbar />

      <div className="p-4 space-y-4">
        <SearchBar search={search} setSearch={setSearch} />
        <FilterSort setCategory={setCategory} setSort={setSort} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {list.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </>
  )
}

export default App
