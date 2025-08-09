import {useNavigate } from "react-router-dom";
import "./activity.css";
const activity1 = () => {
  const navigate = useNavigate();
  return (
    <div style={{height:"100%"}}>
      <div className="activity1-container"> 
        <h1>Activity1</h1>
        <div className="EmptyContainer">

        </div>
      </div>
      <div className="activity1-actions">
        <button>Previous</button>
        <button onClick={() => navigate("/activity/activity2")}>submit</button>
      </div>
    </div>
  );
};

export default activity1;
