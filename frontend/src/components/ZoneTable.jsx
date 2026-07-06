const ZoneTable =({zones, onEdit, onDelete})=>{
    return(
        <div className="bg-white rounded shadow p-6">

            <h2 className="text-2xl font-bold mb-4">Zone List</h2>

            <table className="w-full border-collapse">
                <thead>
                    <tr className="bg-green-700 text-white">
                        <th className="p-3 text-left">Park</th>
                        <th className="p-3 text-left">Zone Name</th>
                        <th className="p-3 text-left">Zone Type</th>
                        <th className="p-3 text-left">Capacity</th>
                        <th className="p-3 text-left">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {zones.length === 0 ?(
                        <tr>
                            <td colSpan="5" className="text-center p-6">No Zones Found</td>
                        </tr>
                    ):(
                        zones.map((zone)=>{
                            return(
                            <tr key={zone.id} className="border-b">
                                <td className="p-3">{zone.park_name}</td>
                                <td className="p-3">{zone.zone_name}</td>
                                <td className="p-3">{zone.park_types}</td>
                                <td className="p-3">{zone.capacity}</td>
                                <td className="p-3 text-center">
                                    <button
                                        onClick={()=>onEdit(zone)}
                                        className="bg-blue-600 text-white px-3 py-1 rounded mr-2"
                                    >Edit</button>

                                    <button
                                        onClick={()=>onDelete(zone.id)}
                                        className="bg-red-600 text-white px-3 py-1 rounded"
                                    >Delete</button>
                                </td>
                            </tr>
                            )
                        })
                    )}
                </tbody>
            </table>
        </div>

    )
}

export default ZoneTable