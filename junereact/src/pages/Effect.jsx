import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Effect = () => {

    const [num, setnum] = useState(0)
    const [name, setname] = useState("Ademola")

    const [products, setproducts] = useState([])
    const [loading, setloading] = useState(true)

    useEffect(() => {
        // console.log("i am monitoring")
        // // alert("you are about to leave this page")
        // clickMe()

        const clickMe = () => {
            let url = 'https://fakestoreapi.com/products'
            axios.get(url)
                .then((res) => {
                    console.log(res.data)
                    setproducts(res.data)
                    setloading(false)
                }).catch((error) => {
                    console.log("error is:", error.message)
                })

        };

        clickMe();


    }, [])



    return (
        <div>
            <p onClick={() => setnum(num + 1)}>{num}</p>
            <p onClick={() => setname("Emmanuel")}>{name}</p>
            {/* <button onClick={clickMe}>Click me</button> */}
            {loading ? <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
            </div> : <div style={{ display: "flex", flexWrap: "wrap", gap: '60px', width: '1200px', margin: '0 auto' }}>
                {products.map((product, index) => (
                    <div key={index} style={{}}>
                        <img src={product.image} alt="" width={150} height={150} />
                        <p>{product.category}</p>
                        <p>{product.price}</p>
                    </div>
                ))}
            </div>}


        </div>
    )
}

export default Effect