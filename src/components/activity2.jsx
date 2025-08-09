import { Outlet, useNavigate } from "react-router-dom";
const activity2 = () => {
  const navigate = useNavigate();
  return (
    <div style={{ height: "100%" }}>
      <div className="activity1-container">
        <h1>Activity2</h1>
        <div className="EmptyContainer">

        </div>
      </div>
      <div className="activity1-actions">
        <button onClick={() => navigate("/activity")}>Previous</button>
        <button onClick={() => navigate("/activity/activity3")}>submit</button>
      </div>
    </div>
  );
};

export default activity2;
