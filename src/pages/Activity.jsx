import { Outlet, useLocation } from "react-router-dom";
import "./Activity.css";

const Activity = () => {
  const location = useLocation();
  
  const getCurrentStep = () => {
    const path = location.pathname;
    if (path.includes('activity1') || path === '/activity') return 1;
    if (path.includes('activity2')) return 2;
    if (path.includes('activity3')) return 3;
    if (path.includes('activity4')) return 4;
    return 1;
  };
  
  const currentStep = getCurrentStep();

  return (
    <div className="activity-page">
      <div className="active-page">
        <div className="progress-bar">
          <div className="progress">
            <div className="ProgressContainer">
              <div 
                style={{
                  backgroundColor: currentStep > 1 ? "rgba(52, 216, 52, 0.66)" : "gray",
                  transition: "background-color 0.3s ease"
                }}
              ></div>
              <div 
                style={{
                  backgroundColor: currentStep > 2 ? "rgba(52, 216, 52, 0.66)" : "gray",
                  transition: "background-color 1s ease"
                }}
              ></div>
              <div 
                style={{
                  backgroundColor: currentStep > 3 ? "rgba(52, 216, 52, 0.66)" : "gray",
                  transition: "background-color 1s ease"
                }}
              ></div>
            </div>
            <div className="progressIndicator">
              <div 
                style={{
                  backgroundColor: currentStep === 1 ? "rgba(52, 216, 52, 1)" : 
                                  currentStep > 1 ? "rgba(52, 216, 52, 0.8)" : "gray",
                  transition: "background-color 1s ease"
                }}
              >{currentStep >1 ? "✓" :" "}</div>
              <div 
                style={{
                  backgroundColor: currentStep > 2 ? "rgba(52, 216, 52, 0.8)" : "gray",
                  transition: "background-color 0.3s ease"
                }}
              >{currentStep>2 ? "✓" :" "}</div>
              <div 
                style={{
                  backgroundColor: currentStep > 3 ? "rgba(52, 216, 52, 0.8)" : "gray",
                  transition: "background-color 0.3s ease"
                }}
              >{currentStep>3 ? "✓" :" "}</div>
              <div 
                style={{
                  backgroundColor: currentStep > 4 ? "rgba(52, 216, 52, 1)" : "gray",
                  transition: "background-color 0.3s ease"
                }}
              >{currentStep>4 ? "✓" :" "}</div>
            </div>
          </div>
        </div>
        <div className="activity-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Activity;