import React, { useState } from 'react'

const ProductAdd = () => {

    const [prodImage, setprodImage] = useState('');
    const [prodName, setprodName] = useState('');
    const [prodPrice, setprodPrice] = useState(0);
    const [prodQuantity, setprodQuantity] = useState(0)
    const [allProducts, setallProducts] = useState([])
    const [currentProd, setcurrentProd] = useState(0)

    let products = {
        prodImage,
        prodName,
        prodPrice,
        prodQuantity,
    }

    const addProd = () => {

        setallProducts([...allProducts, products])

        console.log(allProducts)

    }

    const removeItem = (index) => {
        console.log(`${index}`)

        allProducts.splice(index, 1)

        setallProducts([...allProducts])
    }









    const editItem = (index, product) => {
        console.log(index, product)
        let newProducts = [...allProducts]
        newProducts.splice(index, 1, product)
        setallProducts([...newProducts])

    }


    return (
        <>
            <input type="url" placeholder='Enter product image url' onChange={(e) => setprodImage(e.target.value)} />
            <input type="text" placeholder='Enter prod Name' onChange={(e) => setprodName(e.target.value)} />
            <input type="number" placeholder='Enter prod price' onChange={(e) => setprodPrice(e.target.value)} />
            <input type="number" placeholder='Enter prod quantity' onChange={(e) => setprodQuantity(e.target.value)} />
            <button onClick={addProd}>Add products</button>






            {allProducts.map((prod, index) => (
                <div key={index}>
                    <h3>{prod.prodName}</h3>
                    <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal" onClick={() => setcurrentProd(index)}>Edit</button>
                    <button onClick={() => removeItem(index)}>Delete</button>



                    <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                        <div className="modal-dialog">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h1 className="modal-title fs-5" id="exampleModalLabel">Edit product</h1>
                                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>
                                <div className="modal-body">

                                    <input type="url" placeholder='Enter product image url'  onChange={(e) => setprodImage(e.target.value)} />
                                    <input type="text" placeholder='Enter prod Name' onChange={(e) => setprodName(e.target.value)} />
                                    <input type="number" placeholder='Enter prod price'  onChange={(e) => setprodPrice(e.target.value)} />
                                    <input type="number" placeholder='Enter prod quantity' onChange={(e) => setprodQuantity(e.target.value)} />


                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                    <button type="button" className="btn btn-primary " data-bs-dismiss="modal" onClick={()=>editItem(currentProd, {prodImage, prodName, prodPrice, prodQuantity})}>Save changes</button>
                                </div>
                            </div>
                        </div>
                    </div>








                </div>

            ))}
        </>
    )
}

export default ProductAdd