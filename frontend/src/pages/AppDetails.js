import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useParams } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import toast from "react-hot-toast";

function AppDetails() {
const { id } = useParams();

const [app, setApp] = useState(null);
const [reviews, setReviews] = useState([]);
const [comment, setComment] = useState("");
const [rating, setRating] = useState(5);

// FETCH APP + REVIEWS
useEffect(() => {
fetchApp();
fetchReviews();
}, [id]);

const fetchApp = async () => {
try {
const res = await api.get(`/apps/${id}`);
setApp(res.data);
} catch (err) {
console.log(err);
}
};

const fetchReviews = async () => {
try {
const res = await api.get(`/reviews/${id}`);
setReviews(res.data);
} catch (err) {
console.log(err);
}
};

// ADD REVIEW
const handleReview = async () => {
if (!localStorage.getItem("token")) {
toast.error("Login first bro 😄");
return;
}


try {
  await api.post("/reviews", {
    appId: id,
    comment,
    rating,
  });

  toast.success("Review added 😄");

  setComment("");
  setRating(5);

  fetchReviews();
} catch (err) {
  console.log(err);
}


};

// INSTALL APP (INCREASE DOWNLOAD)
const handleInstall = async () => {
try {
await api.put(`/apps/download/${id}`);


  toast.success("App downloaded 😄");

  fetchApp(); // refresh downloads
} catch (err) {
  console.log(err);
}


};

if (!app) return <div className="container mt-4">Loading...</div>;

return ( <div className="container mt-4">


  {/* APP HEADER */}
  <div className="d-flex align-items-center mb-4">
    <div className="icon-box me-3">
      {app?.name?.charAt(0)}
    </div>

    <div>
      <h3 className="fw-bold">{app.name}</h3>

      <div className="d-flex align-items-center">
        <FaStar className="text-warning me-1" />
        {app.rating}
      </div>
    </div>
  </div>

  {/* DESCRIPTION */}
  <p className="text-muted">{app.description}</p>

  {/* INSTALL BUTTON */}
  <button className="btn btn-success mb-3" onClick={handleInstall}>
    Install
  </button>

  <hr />

  {/* ADD REVIEW */}
  {localStorage.getItem("token") ? (
    <>
      <h4>Add Review</h4>

      <input
        type="number"
        className="form-control mb-2"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        min="1"
        max="5"
      />

      <textarea
        className="form-control mb-2"
        placeholder="Write comment..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <button className="btn btn-dark mb-3" onClick={handleReview}>
        Submit Review
      </button>
    </>
  ) : (
    <p className="text-muted">🔒 Please login to add review</p>
  )}

  {/* SHOW REVIEWS */}
  <h4>Reviews</h4>

  {reviews.length === 0 ? (
    <p>No reviews yet</p>
  ) : (
    reviews.map((r, i) => (
      <div key={i} className="border p-2 mb-2 rounded">
        ⭐ {r.rating}
        <p>{r.comment}</p>
      </div>
    ))
  )}

</div>


);
}

export default AppDetails;
