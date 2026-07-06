export const saveTokens=(access,refresh)=>{
    localStorage.setItem('access',access)
    localStorage.setItem('refresh',refresh)
}

export const logout= () =>{
    localStorage.removeItem("access")
    localStorage.removeItem("refresh")
    localStorage.removeItem("role")
}