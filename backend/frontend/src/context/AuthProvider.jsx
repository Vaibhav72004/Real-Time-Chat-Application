import React from 'react'
import Cookies from 'js-cookie'
import { createContext, useContext, useState } from 'react'


export const AuthContext = createContext()
// Childer matbal hum kisi bhi component me context api ka use kr sakte hai
export const AuthProvider = ({children}) => {
    const initialUserState = Cookies.get("jwt") || localStorage.getItem("ChatApp");

    // Parse the user data and storing in state.
    const [authUser, setAuthUser] = useState(initialUserState ? JSON.parse(initialUserState) : undefined);

  return (
    <AuthContext.Provider value={{authUser, setAuthUser}}>
        {children}
    </AuthContext.Provider>
  )
}

// Hook to use the AuthContext
// This will be used in other components to access auth state
export const useAuth = () => useContext(AuthContext); 