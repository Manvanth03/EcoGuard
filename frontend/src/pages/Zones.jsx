import { useEffect,useState } from "react";
import Layout from "../components/Layout";
import ZoneForm from "../components/ZoneForm"
import ZoneTable from "../components/ZoneTable"
import API from "../services/api"


const Zones = () => {

    const [zones,setZones]=useState([])
    const [parks,setParks]=useState([])
    const [editingZone, setEditingZone]=useState(null)


    const fetchZones =async() =>{
        try{
            const res= await API.get("parks/zones/")
            console.log(res.data)
            setZones(res.data)
        }catch(error){
            console.log(error)
        }
    }

    const fetchParks =async ()=>{
        try{
            const res= await API.get("parks/")
            
            setParks(res.data)
        }catch(error){
            console.log(error)
        }
    }

    const handleSubmit =async(formData) =>{
        try{
            if(editingZone){
                await API.put(
                    `parks/zones/${editingZone.id}/`,
                    formData
                )
                setEditingZone(null)
            }else{
                await API.post("parks/zones/",formData)
            }
            await fetchZones()
        }catch(error){
            console.log(error)
        }
    }

    const handleEdit = (zone) =>{
        setEditingZone(zone)
    }

    const handleDelete =async(id) =>{
        const confirmDelete=window.confirm("Are you sure want to delete this zone?")

        if(!confirmDelete){
            return
        }
        try{
            await API.delete(`parks/zones/${id}/`)
            await fetchZones()
        }catch(error){
            console.log(error)
        }
    }

    useEffect(()=>{
        fetchZones()
        fetchParks()
    },[])

    return (
        <Layout>
            <ZoneForm parks={parks} editingZone={editingZone} onSubmit={handleSubmit}/>
            <ZoneTable zones={zones} onEdit={handleEdit} onDelete={handleDelete} />
        </Layout>
    );
};

export default Zones;