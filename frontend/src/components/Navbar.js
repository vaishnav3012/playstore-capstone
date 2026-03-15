import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const token = localStorage.getItem("token");

  return (
    <div className="bg-dark text-white p-3 d-flex justify-content-between align-items-center">
      
      {/* LEFT */}
      <h4 className="m-0">
        🚀 <Link to="/" className="text-white text-decoration-none">
          Play Store Clone
        </Link>
      </h4>

      {/* RIGHT */}
      <div>
        {token ? (
          <button
            className="btn btn-outline-light"
            onClick={() => {
              localStorage.removeItem("token");
              window.location.href = "/login";
            }}
          >
            Logout
          </button>
        ) : (
          <Link to="/login" className="btn btn-outline-light">
            Login
          </Link>
        )}
      </div>
    </div>
  );
}

export default Navbar;