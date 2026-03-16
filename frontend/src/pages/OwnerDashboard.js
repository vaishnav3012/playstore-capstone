import React, { useEffect, useState } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

function OwnerDashboard() {

const [apps, setApps] = useState([]);
const token = localStorage.getItem("token");

useEffect(() => {
fetchApps();
}, []);

const fetchApps = async () => {
try {
const token = localStorage.getItem("token");

const res = await api.get("/apps", {
  headers: {
    Authorization: token,
  },
});

setApps(res.data);

} catch (err) {
console.log(err);
}
};

// DELETE
const handleDelete = async (id) => {
try {
await api.delete(`/apps/${id}`, {
headers: { Authorization: token }
});


  toast.success("Deleted");
  fetchApps();
} catch (err) {
  console.log(err);
}


};

// TOGGLE VISIBILITY
const handleToggle = async (id) => {
try {
await api.put(`/apps/toggle/${id}`, {}, {
headers: { Authorization: token }
});


  toast.success("Updated");
  fetchApps();
} catch (err) {
  console.log(err);
}


};

return ( <div className="container mt-4">


  <h3>Owner Dashboard</h3>

  {apps.map(app => (
    <div key={app._id} className="border p-3 mb-2 rounded">

      <h5>{app.name}</h5>

      <p>Downloads: {app.downloads}</p>

      <p>Status: {app.visible ? "Visible" : "Hidden"}</p>

      <button
        className="btn btn-warning me-2"
        onClick={() => handleToggle(app._id)}
      >
        Toggle Visibility
      </button>

      <button
        className="btn btn-danger"
        onClick={() => handleDelete(app._id)}
      >
        Delete
      </button>

    </div>
  ))}

</div>


);
}

export default OwnerDashboard;
