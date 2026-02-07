import { useLocation, Link } from "react-router-dom";
import "./result.css";

function Result() {
  const { state } = useLocation();

  if (!state) {
    return <h2 style={{ textAlign: "center" }}>No data found</h2>;
  }

  return (
    <div className="result-container">
      <div className="result-card">
        <h2>Account Created 🎉</h2>
        <p className="result-subtitle">
          Your registration details are below
        </p>

        <div className="result-list">
          {Object.entries(state).map(([key, value]) => (
            <div className="result-row" key={key}>
              <span className="label">
                {key.replace(/([A-Z])/g, " $1")}
              </span>
              <span className="value">{value}</span>
            </div>
          ))}
        </div>

        <Link to="/" className="back-btn">
          Create Another Account
        </Link>
      </div>
    </div>
  );
}

export default Result;
