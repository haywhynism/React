import React from 'react'
import { useSelector } from 'react-redux'

const Home = () => {

  const ayomide = useSelector((state)=>state.counterReducer.count)
  return (
    <>
    <h1>I am at home</h1>

    <h1>{ayomide}</h1>
    </>
  )
}

export default Home