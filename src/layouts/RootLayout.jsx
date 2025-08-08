import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "./RootLayout.css"; 

const RootLayout = () => {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <Outlet />
      </div>
    </div>
  );
};

export default RootLayout;
