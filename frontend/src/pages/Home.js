import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api";

function Home() {
  const [apps, setApps] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedRating, setSelectedRating] = useState("all");
  // FETCH APPS
  useEffect(() => {
    const fetchApps = async () => {
      try {
        const res = await api.get("/apps");
        setApps(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchApps();
  }, []);

  // INSTALL BUTTON
  const handleInstall = (id) => {
    toast.success("App Installed Successfully!");

    setApps((prev) =>
      prev.map((item) =>
        item._id === id ? { ...item, installed: true } : item
      )
    );
  };

  // FILTER APPS
  const filteredApps = apps.filter((item) => {
    const matchCategory =
      selectedCategory === "all" || item.genre === selectedCategory;

    const matchSearch =
      item.name?.toLowerCase().includes(search.toLowerCase());

     const matchRating =
    selectedRating === "all" || item.rating >= selectedRating;  

    return matchCategory && matchSearch && matchRating;
  });

  return (
    <div className="container mt-4">

      {/* SEARCH */}
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search apps..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* CATEGORY BUTTONS */}
      <div className="mb-3">
        <button
          className={`btn me-2 ${
            selectedCategory === "all" ? "btn-dark" : "btn-outline-dark"
          }`}
          onClick={() => setSelectedCategory("all")}
        >
          All
        </button>

        <button
          className={`btn me-2 ${
            selectedCategory === "social" ? "btn-dark" : "btn-outline-dark"
          }`}
          onClick={() => setSelectedCategory("social")}
        >
          social
        </button>

        <button
          className={`btn me-2 ${
            selectedCategory === "music" ? "btn-dark" : "btn-outline-dark"
          }`}
          onClick={() => setSelectedCategory("music")}
        >
          music
        </button>

        <button
          className={`btn me-2 ${
            selectedCategory === "entertainment"
              ? "btn-dark"
              : "btn-outline-dark"
          }`}
          onClick={() => setSelectedCategory("entertainment")}
        >
          entertainment
        </button>

        <button
          className={`btn ${
            selectedCategory === "communication"
              ? "btn-dark"
              : "btn-outline-dark"
          }`}
          onClick={() => setSelectedCategory("communication")}
        >
          communication
        </button>
      </div>

      <div className="mb-3">
        <b>Filter by rating:</b>

     <button
      className="btn btn-outline-dark ms-2"
       onClick={() => setSelectedRating("all")}
    >
        All
     </button>

     <button
    className="btn btn-outline-dark ms-2"
    onClick={() => setSelectedRating(4)}
  >
    4★+
  </button>

  <button
    className="btn btn-outline-dark ms-2"
    onClick={() => setSelectedRating(4.5)}
  >
    4.5★+
  </button>
</div>

      {/* TITLE */}
      <h2 className="mb-4">🔥 Recommended for you</h2>

      {/* APP CARDS */}
      <div className="row">
        {filteredApps.map((item) => (
          <div className="col-md-4 mb-4" key={item._id}>
            <Link
              to={`/app/${item._id}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div className="card p-3 shadow-sm d-flex flex-row align-items-center">

                {/* LOGO */}
                <img
                  src={
                    item.logo
                      ? item.logo.startsWith("/logos/")
                        ? item.logo
                        : `/logos/${item.logo}`
                      : "/logos/default.png"
                  }
                  alt={item.name}
                  width="60"
                  height="60"
                  style={{ borderRadius: "15px", marginRight: "15px" }}
                />

                {/* TEXT */}
                <div style={{ flex: 1 }}>
                  <h5>{item.name}</h5>
                  <p className="text-muted mb-1">{item.description}</p>
                  ⭐ {item.rating}
                </div>

                {/* BUTTON */}
                <div>
                  {item.installed ? (
                    <button className="btn btn-secondary">
                      Installed
                    </button>
                  ) : (
                    <button
                      className="btn btn-primary"
                      onClick={(e) => {
                         e.preventDefault(); // stop opening details page

                         if (!localStorage.getItem("token")) {
                         toast.error("Login first bro 😄");
                         return;
                               }

                        handleInstall(item._id);
                        }}
                    >
                      Install
                    </button>
                  )}
                </div>

              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;