import React from 'react'
import { useState, useEffect } from 'react'
//import restaurants from '../data/MochData'
import Stars from './Stars'

const RestaurantCard = ({data}) => {
  return (
    <section className='p-8 flex flex-col flex-1 w-full'>
    <div className='mt-auto'>
        <img src={data.image} alt={data.name} className='w-full h-48 object-cover'/>
        <h3 className='text-xl pt-2 font-semibold leading-tight line-clamp-2 min-h-14 mx-3'>{data.name}</h3>

    <div className='flex flex-col flex-1 p-2'>
        <div className='flex items-center gap-5'>
        <Stars count={data.rating} size={14} />
        <span className='text-12 text-slate-900 font-bold'>{data.rating}</span>
      </div>

        <p className='text-gray-600'>{data.category} . {data.priceRange}</p>
        <span className={`mt-auto self-end px-1 py-1 text-sm font-semibold rounded-full ml-50 whitespace-nowrap ${
        data.isOpen ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
      }`}>
      {data.isOpen ? "OPEN NOW" : "CLOSED"}</span>
        <button className='w-full mt-4 bg-slate-800 text-white py-2  hover:bg-slate-700'>LEARN MORE</button>
    </div>
    </div>
    </section>
  )
}

const RestaurantGrid = ({filterOpen, filterPrice, filterCategory}) => {
    const [restaurants, setRestaurants] = useState([])
    const [loading, setLoading] = useState(true)
    const [visibleCount, setVisibleCount] = useState(4)

    useEffect(() => {
  fetch('https://69fa9ca988a7af0ecca789fd.mockapi.io/api/v1/restaurants')
    .then(res => res.json())
    .then(data => {
    const list = Array.isArray(data) ? data : data.results ?? []
  setRestaurants(list)
  setLoading(false)
    })
    .catch(err => {
      console.log('Error:', err)  // ← cek error
      setLoading(false)
    })
}, [])

     const filtered = restaurants
    .filter(r => filterOpen ? r.isOpen : true)
    .filter(r => filterPrice ? r.priceRange === filterPrice : true)
    .filter(r => filterCategory ? r.category === filterCategory : true)

    const visible = filtered.slice(0, visibleCount) 
    const hasMore = visibleCount < filtered.length
    return (
    <div>
        <div  className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4'>
            {visible.map((resto) =>
            <RestaurantCard key={resto.id} data={resto} />
        )} 
        </div>

        {hasMore && (
        <div className='flex justify-center w-full mt-3 mx-7'>
          <button
            onClick={() => setVisibleCount(prev => prev + 4)}
            className='px-16 py-3 my-5 border border-gray-400 text-sm tracking-widest hover:bg-gray-100'
          >
            LOAD MORE
          </button>
        </div>
      )}
    </div>
    )
}

export default RestaurantGrid
