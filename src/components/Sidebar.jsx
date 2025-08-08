import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="app-name">My Apps</div>
      <div className="nav-links">
        <p>
          <NavLink to="/dashboard">Dashboard</NavLink>
        </p>
        <p>
          <NavLink to="/activity">Activity</NavLink>
        </p>
        <p>
          <NavLink to="/projects">Projects</NavLink>
        </p>
      </div>
    </div>
  );
};

export default Sidebar;
