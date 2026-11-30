import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment } from '../redux/counterSlice.js'

const Contact = () => {
  const count = useSelector((state)=>state.counterReducer.count);
  const dispatch = useDispatch();
  return (
    <>
    <h1>This is contact page</h1>

    <h1>{count}</h1>

    <button onClick={()=>dispatch(increment())}>Increase</button>
    
    </>
  )
}

export default Contact