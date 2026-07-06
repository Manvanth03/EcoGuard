import { useState, useEffect } from "react";

const ZoneForm = ({ onSubmit, editingZone, parks }) => {
  const [formData, setFormData] = useState({
    park: "",
    name: "",
    zone_type: "safari",
    capacity: "",
  });

  useEffect(() => {
    if (editingZone) {
      setFormData({
        park: editingZone.park,
        zone_name: editingZone.zone_name,
        zone_type: editingZone.zone_type,
        capacity: editingZone.capacity,
      });
    }
  }, [editingZone]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);

    setFormData({
      park: "",
      zone_name: "",
      zone_type: "safari",
      capacity: "",
    });
  };

  return(
    <form 
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow mb-6"
    >
        <h2 className="text-2xl font-bold mb-4">{editingZone ? "Update Zone" : "Add Zone"}</h2>

        <select name="park"
            value={formData.park}
            onChange={handleChange}
            className="w-full border p-3 rounded mb-4"
        >
            <option value="">Select Park</option>

            {parks.map((park)=>(
                <option key={park.id} value={park.id}>{park.name}</option>
            ))}
        </select>

        <input type="text" name="zone_name" placeholder="Zone Name" value={formData.zone_name} onChange={handleChange} className="w-full border p-3 rounded mb-4"  />

        <select name="zone_type"
            value={formData.zone_type}
            onChange={handleChange}
            className="w-full border p-3 rounded mb-4" >
                <option value="safari">Safari</option>
                <option value="trekking">Trekking</option>
                <option value="restricted">Restricted</option>
        </select>

        <input type="number" name="capacity" placeholder="Capacity" value={formData.capacity} onChange={handleChange} className="w-full border p-3 rounded mb-4"  />

        <button className="bg-green-700 text-white px=6 py-3 rounded">{editingZone ? "Update Zone" : "Add Zone"}</button>
    </form>
  )
};

export default ZoneForm
