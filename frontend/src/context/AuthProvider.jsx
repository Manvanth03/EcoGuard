import { useState } from "react"
import AuthContext from "./AuthContext"

const AuthProvider=({children}) =>{
    const [isAuthenticated, setIsAuthenticated]=useState(
        !!localStorage.getItem("access")
    )

    return(
        <AuthContext.Provider 
            value={{
                isAuthenticated,
                setIsAuthenticated
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider