import { act, useEffect, useState } from 'react'
import './App.css'
import Item from './Components/Item'
function App() {
  const [products,setProducts]=useState([])
  const [skip,setSkip]=useState(0)
  const [loading,setLoading]=useState(false)
  const [max,setMax]=useState(false)
  const [error,setError]=useState(false)
  const [active,setActive]=useState(false)
  const limit=20
  const maxProducts=100
  async function  fetchProducts() {
    setLoading(true)
    try {
      const res=await fetch(`http://dummyjson.com/products?limit=${limit}&skip=${skip}&select=title,price,thumbnail`)
      const data=await res.json()
      setProducts((prev)=>([...prev,...data.products]))
      if(skip+20>=100){
        setMax(true)
      }
    } catch(e) {
      setError(e.message || "unknown")
    } finally {
      setLoading(false)
    }
  }
  useEffect(()=>{fetchProducts()},[skip])

  function loadMore() {
    setSkip((prev)=>((prev + 20)))
  }

  function prev() {
    setSkip(0)
    console.log(
      "you click in prev"
    )
    setProducts([])
    setMax(false)
    console.log(skip)
  }
  const style={
    backgroundColor:active?"red":""
  }
  function handle(id) {
    console.log(id)
  }
  console.log(products)
  return (
     <>
   
      <div className='container'>
      {loading ?<h1>loading ....</h1>:

       products.map((item)=>{
        return (
            <Item 
            id={item.id}
            title={item.title}
            thumbnail={item.thumbnail}
            fun={()=>handle(item.id)}
            
            />
        )
      })}
      </div>
      <button onClick={max?prev:loadMore} >{max?"prev":"load more"}</button>
     </>
  )
}

export default App
