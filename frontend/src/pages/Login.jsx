import {saveTokens} from "../services/auth"
import AuthContext from "../context/AuthContext"
import API from "../services/api"
import { useNavigate } from "react-router-dom"
import { useContext, useState } from "react"

const Login= () =>{
    const navigate =useNavigate()
    const {setIsAuthenticated}=useContext(AuthContext)

    const [formData, setFormData]=useState({
        username:"",
        password:"",
        role:"visitor"
    })

    const handleChange= (e) =>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        })
    }

    const handleSubmit =async (e) =>{
        e.preventDefault()
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");

        try{
            
            const res= await API.post("users/login/",formData)

            saveTokens(res.data.access, res.data.refresh)
            

            localStorage.setItem("role",res.data.role)
            localStorage.setItem("username",formData.username)

            setIsAuthenticated(true)

            navigate('/dashboard')
        }catch(error){
            console.log(error)
            alert("Login Failed")
        }
    }

    

    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-950">
            <form onSubmit={handleSubmit}
                className="bg-gray-900 p-8 rounded-xl w-96 shadow-lg"
            >
                <h2 className="text-white text-3xl font-bold mb-6 text-center">
                    EcoGuard Login
                </h2>
                <select name="role" onChange={handleChange}
                className="w-full p-3 mb-4 rounded">
                    <option value="visitor">Visitor</option>
                    <option value="manager">Manager</option>
                    <option value="ranger">Ranger</option>
                </select>

                <input 
                    type="text"
                    name="username"
                    placeholder="Username"
                    onChange={handleChange}
                    className="w-full p-3 mb-4 rounded"
                />

                <input 
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    className="w-full p-3 mb-4 rounded"
                 />

                 <button
                    type="submit"
                    className="w-full bg-green-600 text-white p-3 rounded"
                 >Login</button>
            </form>
        </div>
    )
}
export default Login