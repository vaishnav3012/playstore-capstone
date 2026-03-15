import React, { useState } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await api.post("/auth/login", { email, password });

      localStorage.setItem("token", res.data.token);

      toast.success("Login successful 😎");

      window.location.href = "/";
    } catch (err) {
      toast.error("Invalid credentials");
    }
  };

  return (
    <div className="container mt-5">
      <h3>Login</h3>

      <input
        className="form-control mb-2"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        className="form-control mb-2"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="btn btn-dark" onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;