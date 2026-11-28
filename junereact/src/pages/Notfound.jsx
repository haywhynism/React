import React from 'react'
import { useNavigate } from 'react-router-dom'

const Notfound = () => {

    let navigate = useNavigate()

    const goHome=()=>{
        alert('you dey go home')
        navigate('/')
    }
  return (
    <>
    <h1  style={{backgroundg: 'green', color: 'red', fontSize: '70px', textAlign: 'center'}}>Abeg where you dey go</h1>

        <button onClick={()=>goHome()}>Go Home</button>
    </>
  )
}

export default Notfound