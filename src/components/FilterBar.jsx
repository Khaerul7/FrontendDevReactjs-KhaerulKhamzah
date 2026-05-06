//import restaurants from "../data/MochData"

const FilterBar = ({filterOpen, onToggle, filterPrice, onPriceChange, filterCategory, onCategoryChange, onClear}) => {
  return (
    <section className='flex flex-wrap border items-center p-3 mt-5 gap-3 min-h-15'>
    <div className='flex items-center mx-7'>
      <span>Filter By :</span>
    </div>
    
       <button
        onClick={onToggle}
        className={`flex items-center gap-2 px-4 py-1.5 rounded-full border text-sm transition-all
          ${filterOpen
            ? 'bg-green-100 border-green-300 text-green-700'
            : 'bg-white border-gray-300 text-gray-500'
          }`}
      >
        <span className={`w-2.5 h-2.5 rounded-full transition-colors
          ${filterOpen ? 'bg-green-500' : 'bg-gray-300'}`}
        />
        Open Now
      </button>
      <select onChange={onPriceChange} className='shadow-md'> 
        <option value="">Price</option>
        <option value="$">$</option>
        <option value="$$">$$</option>
        <option value="$$$">$$$</option>
        <option value="$$$$">$$$$</option>
      </select>

      <select onChange={onCategoryChange} className='shadow-md'>
        <option value="">Categories</option>
        <option value="THAI">Thai</option>
        <option value="JAPANESE">Japanese</option>
        <option value="ITALIAN">Italian</option>
        <option value="SEAFOOD">Seafood</option>
      </select>
      
      <button onClick={onClear} className='ml-auto border w-30 over:text-gray-600 px-3 py-1.5'>Clear All</button>

      
    
    </section>
  )
}


export default FilterBar
