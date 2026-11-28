import React from 'react'

const Buttons = ({name, color, func}) => {

    return (
        <>
            <button className={color} onClick={()=>func("Emmanuel")}>{name}</button>


        </>
    )
}

export default Buttons