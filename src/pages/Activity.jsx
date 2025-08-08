import { Outlet, useNavigate, useLocation } from "react-router-dom";

const Activity = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isOnChildRoute = location.pathname !== "/activity";

  return (
    <div>
      {!isOnChildRoute && (
        <div>
          <h1>Activity Page</h1>
          <button onClick={() => navigate("activity1")}>Activity1</button>
          <button onClick={() => navigate("activity2")}>Activity2</button>
        </div>
      )}
      <Outlet />
    </div>
  );
};

export default Activity;