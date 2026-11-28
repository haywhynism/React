import React, { useState } from 'react'
import Buttons from './Buttons'



const FirstClass = () => {
    const [num, setnum] = useState(40)
    const [name, setname] = useState("Ayomide")

    const increase = (num) => {
        setnum(num + 10)
    }

    const shout = (namee) => {
        alert(`hello ${namee}`)
    }
    return (
        <>
            <h1>{num}</h1>
            <h1>{name}</h1>
            <button onClick={() => increase(num)}>Click to increase number</button>
            <button onClick={() => setname("Emmanuel")}>Change Name</button>

            <Buttons />

            <Buttons name={'Add to Cart'} color={' bg-danger'} func={shout} />
            <Buttons name={'Remove from Cart'} color={' bg-success'} func={() => shout("sade")} />
            <Buttons name={'Pay'} color={' bg-warning '} />


        </>
    )
}

export default FirstClass