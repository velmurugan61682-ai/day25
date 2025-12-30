import { useEffect, useState } from 'react'

const Fetch = () => {
  const [user, setUser] = useState([])

  const productFetch = async () => {
    const rest = await fetch("https://dummyjson.com/products")
    const datachange = await rest.json()
    setUser(datachange.products)
  }

  const handlechange = (id)=> {
    const data = user.find(e=>e.id===id)
    alert(`${data.title}, ${data.price}`)
  }

  useEffect(() => {
    productFetch()
  }, [])

  return (
    <div className="bg-gray-500 text-white p-5 mt-10 flex gap-5 flex-wrap">
      {user.map(e => (
        <div key={e.id} className="bg-amber-50 text-black p-2 h-60 rounded w-60">
          <img className="w-25 h-25" src={e.images[0]} alt="" />
          <h1>id: {e.id}</h1>
          <h2>title: {e.title}</h2>
          <h3>price: {e.price}</h3>
          <button className="bg-black text-white p-1 rounded"onClick={() => handlechange(e.id)}>view</button>
        </div>
      ))}
    </div>
  )
}

export default Fetch
