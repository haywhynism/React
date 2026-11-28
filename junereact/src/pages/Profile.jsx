import React from 'react'
import { useParams } from 'react-router-dom'

const Profile = () => {
    console.log(useParams())

    let {username} = useParams()
  return (
    <div>There is something {username}</div>
  )
}

export default Profile