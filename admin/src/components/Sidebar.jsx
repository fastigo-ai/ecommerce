import { useState } from "react";
import {
  Menu,
  X,
  LayoutDashboard,
  Package,
  Users,
  ClipboardList,
  Settings,
  Globe,
  ShoppingCart,
  FileText,
  LogOut,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
// import Logo from "../assets/Logo.jpeg"; // apna logo path

const NavbarSidebar = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const menuItems = [
    { name: "Dashboard", path: "/", icon: <LayoutDashboard size={20} /> },
    { name: "List Products", path: "/list-products", icon: <Package size={20} /> },
    { name: "Update Products", path: "/update-products", icon: <Users size={20} /> },
    { name: "category", path: "/category", icon: <Users size={20} /> },
    { name: "Order History", path: "/order-history", icon: <ClipboardList size={20} /> },
    
    
  ];

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 z-50
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h1 className="lg:text-2xl text-xl font-serif font- text-black flex items-center gap-2">
            {/* <img src={Logo} alt="Logo" className="w-8 h-8 rounded" /> */}
            SINNORA
            
          </h1>
          <button className="md:hidden text-gray-700" onClick={toggleSidebar}>
            <X size={24} />
          </button>
        </div>

        {/* Sidebar Links */}
        <nav className="p-4 space-y-2">
          {menuItems.map((item, index) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={index}
                to={item.path}
                onClick={() => setSidebarOpen(false)} 
                className={`flex items-center gap-3 p-2 rounded-md transition 
                  ${
                    isActive
                      ? "bg-stone-400 text-black"
                      : "text-gray-700 hover:bg-stone-300"
                  }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-full p-4">
          <Link
            to="/logout"
            className="flex items-center justify-center gap-2 w-full bg-green-500 text-white py-2 rounded-md"
            onClick={() => setSidebarOpen(false)}
          >
            <LogOut size={18} /> Log Out
          </Link>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:ml-64">
        {/* Top Navbar */}
        <header className="flex items-center justify-between p-3.5 bg-stone-200 shadow-lg ">
          <div className="flex items-center gap-2">
            <button className="md:hidden text-gray-700" onClick={toggleSidebar}>
              <Menu size={24} />
            </button>
            <h2 className="text-lg  font-semibold">Dashboard</h2>
          </div>

          <div className="flex items-center gap-4">
            
            
            <img
              src="https://i.pravatar.cc/40"
              alt="User"
              className="w-9 h-9 rounded-full border"
            />
          </div>
        </header>
         <div className="border-b border-black"></div>

        {/* Children Pages */}
        <main className="p-6 bg-gray-200 flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
};

export default NavbarSidebar;
