import React, { useState } from 'react'

const DisplayProducts = () => {
     const [prodName, setProdName] = useState('')
      const [prodPrice, setProdPrice] = useState('')
      const [prodDescription, setProdDescription] = useState('')
      const [prodImage, setprodImage] = useState('')
      const [prodQuantity, setProdQuantity] = useState(0)
      const [allProduct, setallProduct] = useState([])
    return (
        <>

            {allProduct.map((product, index) => (
                <div className="card" style={{ width: "18rem" }} key={index}>
                    <img src={prodImage} className="card-img-top" />
                    <div className="card-body">
                        <h5 className="card-title">{product.prodName}</h5>
                        <p className="card-text">{product.prodDescription}</p>
                        <a href="#" className="btn btn-primary">Delete</a>
                    </div>
                </div>
            ))}

        </>
    )
}

export default DisplayProducts