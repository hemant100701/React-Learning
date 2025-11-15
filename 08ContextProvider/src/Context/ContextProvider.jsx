import React, {useState} from 'react';
import UserContext from './userContext'

function ContextProvider({children}) {
    const [user, setUser] = useState('')
  return (
    <UserContext.Provider value = {{user, setUser}}>
        {children}
    </UserContext.Provider>
  )
}

export default ContextProvider
