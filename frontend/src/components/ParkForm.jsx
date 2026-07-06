import { useState, useEffect } from "react";

const ParkForm = ({ onSubmit, editingPark }) => {
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    description: "",
    facilities: "",
  });

  useEffect(() => {
    if (editingPark) {
      setFormData({
        name: editingPark.name,
        location: editingPark.location,
        description: editingPark.description,
        facilities: editingPark.facilities,
      });
    }
  }, [editingPark]);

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
      name: "",
      location: "",
      description: "",
    facilities: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow mb-6"
    >
      <h2 className="text-2xl font-bold mb-4">
        {" "}
        {editingPark ? "Update Park" : "Add Park"}
      </h2>

      <input
        name="name"
        type="text"
        placeholder="Park Name"
        value={formData.name}
        onChange={handleChange}
        className="w-full border p-3 rounded mb-4"
      />

      <input
        type="text"
        name="location"
        placeholder="Location"
        value={formData.location}
        onChange={handleChange}
        className="w-full border p-3 rounded mb-4"
      />

      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        className="w-full border p-3 rounded mb-4"
      />

      <textarea
        name="facilities"
        placeholder="Facilities"
        value={formData.facilities}
        onChange={handleChange}
        className="w-full border p-3 rounded mb-4"
      />

      <button className="bg-green-700 text-white px-6 py-3 rounded">
        {" "}
        {editingPark ? "Update Park" : "Add Park"}{" "}
      </button>
    </form>
  );
};

export default ParkForm;
