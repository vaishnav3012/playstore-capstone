import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const ProgramList = () => {
  const [programs, setPrograms] = useState([]);
  const [enrolled, setEnrolled] = useState([]);
  const [message, setMessage] = useState("");

  
  useEffect(() => {
    fetchPrograms();
    fetchEnrolled();
  }, []);

  const fetchPrograms = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/programs");
      setPrograms(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  
  const fetchEnrolled = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/enroll");
      setEnrolled(res.data.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  
  const enrollProgram = async (programId) => {
    try {
      const res = await axios.post("http://localhost:5000/api/enroll", {
        userId: "USR101",
        programId,
      });

      setMessage("✅ Enrolled Successfully");
      fetchEnrolled();
    } catch (err) {
      setMessage(err.response?.data?.message || "Error enrolling");
    }
  };

  return (
    <div className="container">
      <h1>🏋️ FitTrack Programs</h1>

      {message && <div className="alert">{message}</div>}

   
      <div className="program-grid">
        {programs.map((p) => (
          <div key={p._id} className="card">

            
            <img
              src={
                p.programId === "FTP001"
                  ? "https://images.unsplash.com/photo-1599058917765-a780eda07a3e"
                  : p.programId === "FTP002"
                  ? "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c"
                  : p.programId === "FTP003"
                  ? "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61"
                  : p.programId === "FTP004"
                  ? "https://images.unsplash.com/photo-1599447421416-3414500d18a5"
                  : "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e"
              }
              alt="gym"
              className="card-img"
            />

            <h2>{p.name}</h2>
            <p><b>Category:</b> {p.category}</p>
            <p><b>Level:</b> {p.level}</p>
            <h3>₹ {p.price}</h3>

            <button onClick={() => enrollProgram(p.programId)}>
              Enroll Now
            </button>
          </div>
        ))}
      </div>

     
      <h2 style={{ marginTop: "40px" }}>📌 Enrolled Programs</h2>

      <div className="enrolled-list">
  {enrolled.length === 0 ? (
    <p>No enrollments yet</p>
  ) : (
    [...new Map(enrolled.map(e => [e.programId, e])).values()].map((e) => {
      const program = programs.find(p => p.programId === e.programId);

      return (
        <div key={e._id} className="enrolled-card">
          <b>{program ? program.name : e.programId}</b> <br />
          ₹ {program?.price}
        </div>
      );
    })
  )}
</div>
    </div>
  );
};

export default ProgramList;