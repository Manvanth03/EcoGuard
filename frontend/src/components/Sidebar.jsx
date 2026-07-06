import { NavLink,useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaTree,
  FaMapMarkedAlt,
  FaClipboardList,
  FaPaw,
  FaExclamationTriangle,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";

const Sidebar = () => {
  const role = localStorage.getItem("role");
  const navigate =useNavigate()
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login") ;
};

  return (
    <aside className="w-64 bg-green-900 text-white min-h-screen ">
      {/*Logo*/}

      <div className="p-6 border-b border-green-700">
        <h1 className="text-3xl font-bold">🌿 EcoGuard</h1>
        <p className="mt-3 text-green-200">Role : {role}</p>
      </div>

      {/* Navigation */}
      <nav className="mt-6">
        <NavLink
          to="/dashboard"
          className="flex items-center gap-4 px-6 hover:bg-green-700"
        >
          <FaTachometerAlt />
          Dashboard
        </NavLink>

        {(role === "manager" || role === "visitor") && (
          <NavLink
            to="/parks"
            className="flex items-center gap-4 px-6 hover:bg-green-700"
          >
            <FaTree />
            Parks
          </NavLink>
        )}

        {role === "manager" && (
          <NavLink
            to="/parks/zones"
            className="flex items-center gap-4 px-6 hover:bg-green-700"
          >
            <FaMapMarkedAlt />
            Zones
          </NavLink>
        )}

        {(role === "manager" || role === "visitor") && (
          <NavLink
            to="/bookings"
            className="flex items-center gap-4 px-6 hover:bg-green-700"
          >
            <FaClipboardList />
            Bookings
          </NavLink>
        )}

        {(role === "manager" || role === "ranger") && (
          <NavLink
            to="/wildlife"
            className="flex items-center gap-4 px-6 hover:bg-green-700"
          >
            <FaPaw />
            Wildlife
          </NavLink>
        )}

        {(role === "manager" || role === "ranger") && (
          <NavLink
            to="/incidents"
            className="flex items-center gap-4 px-6 hover:bg-green-700"
          >
            <FaExclamationTriangle />
            Incidents
          </NavLink>
        )}

        <NavLink
          to="/profile"
          className="flex items-center gap-4 px-6 hover:bg-green-700"
        >
          <FaUser />
          Profile
        </NavLink>

        <button
          onClick={handleLogout}
          className="flex items-center gap-4 px-6 hover:bg-green-700"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;
