import React from 'react'
import TimeFace from '../assets/time.webp'

const ImageSection = () => {
  return (
    <div className='container-xl'>
      <img className='mt-2 mb-5 rounded-4' src={TimeFace} height="540" alt="Time" />
    </div>
  )
}

export default ImageSection