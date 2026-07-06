import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import API from "../services/api"

const Register = () =>{
    const navigate=useNavigate()

    const [parks, setParks] =useState([])

    const [formData, setFormData]=useState({
        username:"",
        email:"",
        password:"",
        role:"visitor",
        assigned_park:""
    })

    
    const fetchParks= async () =>{
        try{
            const res= await API.get("http://127.0.0.1:8000/ecoguard/parks/")
            
            setParks(res.data)
        }catch(error){
            console.log(error)
        }
    }
    
    useEffect(() =>{
        fetchParks()
    },[])
    const handleChange = (e) =>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        })
    }

    const handleSubmit =async (e) =>{
        e.preventDefault()

        try{
            await API.post("users/register/",formData)
            alert("Registered Successfully")
            navigate("/login")
        }catch(error){
            alert("Resgistration Failed")
        }
    }

    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-950">
            <form onSubmit={handleSubmit}
                className="bg-gray-900 p-8 rounded-x1 w-96 shadow-lg"
            >
                <h2 className="text-white text-3xl font-bold mb-6 text-center">Register</h2>

                <input type="text"
                    name="username"                
                    placeholder="Username"
                    onChange={handleChange}
                    className="w-full p-3 mb-4 rounded"
                />
                <input type="email"
                    name="email"                
                    placeholder="Email"
                    onChange={handleChange}
                    className="w-full p-3 mb-4 rounded"
                />
                <input type="password"
                    name="password"                
                    placeholder="Password"
                    onChange={handleChange}
                    className="w-full p-3 mb-4 rounded"
                />

                <select name="role" onChange={handleChange} className="w-full p-3 mb-4 rounded">
                    <option value="visitor">Visitor</option>
                    <option value="manager">Manager</option>
                    <option value="ranger">Ranger</option>
                </select>

                {(formData.role==='manager' || formData.role==='ranger') && (
                    <select
                        name="assigned_park"
                        onChange={handleChange}
                        className="w-full p-3 mb-44 rounded"
                    >
                        <option value="">Select Park</option>
                        {parks.map((park) =>{
                            return(
                                <option 
                                key={park.id}
                                value={park.id}
                            >{park.name}</option>
                            )
                            
                        })}
                    </select>
                )}
                <button
                    type="submit"
                    className="w-full bg-green-600 text-white p-3 rounded"
                >Register</button>
            </form>

            
        </div>
    )
}

export default Register