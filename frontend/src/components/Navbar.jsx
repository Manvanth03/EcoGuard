import React from 'react'

const Navbar = () => {

  const username=localStorage.getItem("username")

  return (
    <nav className='h-16 bg-white text-white flex items-center justify-between px-8 shadow'>
        <h2 className='text-2xl font-bold text-green-800'>EcoGuard Dashboard</h2>

        <div className="font-semibold">
          Welcome, {username|| "User"}
        </div>

    </nav>
  )
}

export default Navbar
