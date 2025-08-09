import { useNavigate } from "react-router-dom";
const activity3 = () => {
    const navigate = useNavigate();
    return (
        <div style={{height:"100%"}}>
        <div className="activity1-container"> 
          <h1>Activity3</h1>
          <div className="EmptyContainer">

        </div>
        </div>
        <div className="activity1-actions">
          <button onClick={() => navigate("/activity/activity2")}>Previous</button>
          <button onClick={() => navigate("/activity/activity4")}>submit</button>
        </div>
      </div>
    )
  }
  
  export default activity3;
  