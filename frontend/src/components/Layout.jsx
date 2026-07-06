import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-8 bg-grey-100"> {children} </main>
      </div>
    </div>
  );
};

export default Layout;
