import { useEffect,useState } from "react";
import Layout from "../components/Layout";
import ParkForm from "../components/ParkForm"
import ParkTable from "../components/ParkTable"
import API from "../services/api"

const Parks = () => {

    const [parks,setParks]=useState([])
    const [editingPark, setEditingPark]=useState(null)

    const fetchParks= async ()=>{
        try{
            const res=await API.get("parks/")
            console.log(res.data)
            setParks(res.data)
        }catch(error){
            console.log(error)
        }
    }

    const handleSubmit= async (formData) =>{
        try{
            if(editingPark){
                await API.put(
                    `parks/${editingPark.id}/`,
                    formData

                )
                setEditingPark(null)
            }else{
                await API.post(
                    "parks/",
                    formData
                )
            }
            await fetchParks()
        }catch(error){
            console.log(error)
        }
    }

    const handleEdit=(park)=>{
        setEditingPark(park)
    }

    const handleDelete= async (id)=>{
        const confirmDelete=window.confirm(
            "Are you sure you want to delete this park?"
        )

        if(!confirmDelete) return

        try{
            await API.delete(`parks/${id}/`)
            await fetchParks()
        }catch(error){
            console.log(error)
        }
    }

    useEffect(( )=>{
        fetchParks()
    },[])



    return (
        <Layout>
            <ParkForm
                onSubmit={handleSubmit}
                editingPark={editingPark}
            />
            <ParkTable
                parks={parks}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
        </Layout>
    );
};

export default Parks;