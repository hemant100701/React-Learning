import React, {useContext} from 'react'
import UserContext from './Context/userContext'

function Profile() {
    const {user} = useContext(UserContext);
    if(!user) return <h1>User Not Signed in</h1>
  return (
    <h1>Profile:{user.username} </h1>
  )
}

export default Profile
