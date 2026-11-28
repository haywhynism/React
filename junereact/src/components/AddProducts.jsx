import React, { useState } from 'react'


const Addproducts = () => {
  const [prodName, setProdName] = useState('')
  const [prodPrice, setProdPrice] = useState('')
  const [prodDescription, setProdDescription] = useState('')
  const [prodImage, setprodImage] = useState('')
  const [prodQuantity, setProdQuantity] = useState(0)
  const [allProduct, setallProduct] = useState([])

  const changeName = (event) => {
    console.log(event);

  }

  const handleSubmit = () => {
    let products = {
      prodName,
      prodPrice,
      prodImage,
      prodDescription,
      prodQuantity
    }

    setallProduct([...allProduct, products])
    console.log(allProduct);

  }
  return (
    <>
      <input type="text" placeholder='prodName' onChange={(e) => setProdName(e.target.value)} />
      <input type="text" placeholder='prodPrice' onChange={(e) => setProdPrice(e.target.value)} />
      <input type="text" placeholder='prodImage' onChange={(e) => setprodImage(e.target.value)} />
      <input type="text" placeholder='Prod Description' onChange={(e) => setProdDescription(e.target.value)} />
      <input type="text" placeholder='prodQuantity' onChange={(e) => setProdQuantity(e.target.value)} /> <br />

      <button onClick={handleSubmit}>Add Product</button>


    </>
  )
}

export default Addproducts