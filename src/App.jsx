import { useState } from 'react'
import './App.css'
import React from 'react'
import PageHeader from './components/PageHeader'
import FilterBar from './components/FilterBar'
import RestaurantCard from './components/RestaurantCard'
//import restaurants from './data/MochData'
import RestaurantGrid from './components/RestaurantCard'

const App = () => {
   const [filterOpen, setFilterOpen] = useState(false)
const [filterPrice, setFilterPrice] = useState('')
const [filterCategory, setFilterCategory] = useState('')
  return (
    <div>
      <PageHeader />
      <FilterBar filterOpen={filterOpen}
      onToggle={() => setFilterOpen(!filterOpen)}
      filterPrice={filterPrice}
      onPriceChange={(e) => setFilterPrice(e.target.value)}
      filterCategory={filterCategory}
      onCategoryChange={(e) => setFilterCategory(e.target.value)}
      onClear={() => {
      setFilterOpen(false)
      setFilterPrice('')
      setFilterCategory('')}} />

       <h2 className="text-xl font-semibold my-5 mx-8">All Restaurants</h2>
      <RestaurantGrid filterOpen={filterOpen} filterPrice={filterPrice}
      filterCategory={filterCategory}/>
    </div>
  )
}

export default App

