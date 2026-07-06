const ParkTable =({ parks, onEdit, onDelete}) =>{
    return (
        <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-2xl font-bold mb-4">Park List</h2>

            <table className="w-full border-collapse">
                <thead>
                    <tr className="bg-green-700 text-white">
                        <th className="p-3 text-left">Name</th>

                        
                        <th className="p-3 text-left">Location</th>

                        
                        <th className="p-3 text-left">Actions</th>
 
                    </tr>
                </thead>
                <tbody>
                    {parks.length===0?(
                        <tr>
                            <td
                                colSpan="3"
                                className="text-center p-6"
                            >No parks Found</td>
                        </tr>
                    ):(
                        parks.map((park) =>{
                            return(
                                <tr
                                    key={park.id}
                                    className="border-b"
                                >
                                    <td className="p-3">{park.name}</td>
                                    <td className="p-3">{park.location}</td>

                                    <td className="p-3 text-center">
                                        <button
                                            onClick={()=>onEdit(park)}
                                            className="bg-blue-600 text-white px-3 py-1 rounded mr-2"
                                        >Edit</button>

                                        <button
                                            onClick={()=> onDelete(park.id)}
                                            className="bg-red-600 text-white px-3 py-1 rounded"
                                        >
                                            Delete
                                        </button>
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

export default ParkTable