import Layout from "../components/Layout"
import { useState,useEffect } from "react"
import API from "../services/api"

const Dashboard = () =>{

    const [stats, setStats]=useState({})

    
    const fetchDashboard= async ()=>{
        try{
            const res=await API.get("dashboard/")
            setStats(res.data)
            
        }catch(error){
            console.log(error)
        }
    }
    
    useEffect(() =>{
        fetchDashboard()
    },[])

    return(
        <Layout>
            <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

            <div className="grid grid-cols-4 gap-6">

                <div className="bg-white rounded-xl shadow-lg p-6">
                    <h2 className="text-grey-500">Total Bookings</h2>

                    <p> {stats.total_bookings ?? 0} </p>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">
                    <h2 className="text-grey-500">Wildlife Logs</h2>

                    <p> {stats.total_wildlife_logs ?? 0} </p>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">
                    <h2 className="text-grey-500">Incidents</h2>

                    <p> {stats.total_incidents ?? 0} </p>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">
                    <h2 className="text-grey-500">Assigned Park</h2>

                    <p> {stats.park ?? 'N/A'} </p>
                </div>

            </div>
            
        </Layout>
    )
}

export default Dashboard