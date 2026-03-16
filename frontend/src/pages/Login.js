import React, { useState } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

function Login() {

const [isRegister, setIsRegister] = useState(false);
const [isForgot, setIsForgot] = useState(false);

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [role, setRole] = useState("user");

// ================= LOGIN =================
const handleLogin = async () => {
try {
const res = await api.post("/auth/login", { email, password });


  localStorage.setItem("token", res.data.token);
  localStorage.setItem("role", res.data.user.role);

  toast.success("Login successful 😄");

  window.location.href = "/";

} catch (err) {
  toast.error("Invalid login");
}


};

// ================= REGISTER =================
const handleRegister = async () => {
try {


  await api.post("/auth/register", {
    name,
    email,
    password,
    role
  });

  toast.success("Registered successfully 😄");

  setIsRegister(false);
  setName("");
  setEmail("");
  setPassword("");

} catch (err) {
  toast.error("Registration failed");
}


};

return (
<div className="container mt-5" style={{ maxWidth: "420px" }}>

```
  <div className="card p-4 shadow">

    <h3 className="text-center mb-3">
      {isRegister ? "Register" : "Login"}
    </h3>


    {/* NAME (REGISTER ONLY) */}
    {isRegister && (
      <input
        type="text"
        className="form-control mb-2"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    )}


    {/* EMAIL */}
    <input
      type="email"
      className="form-control mb-2"
      placeholder="Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
    />


    {/* PASSWORD */}
    <input
      type="password"
      className="form-control mb-2"
      placeholder="Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />


    {/* ROLE SELECT (REGISTER ONLY) */}
    {isRegister && (
      <select
        className="form-control mb-2"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="user">User</option>
        <option value="owner">Owner</option>
      </select>
    )}


    {/* BUTTON */}
    <button
      className="btn btn-dark w-100 mb-3"
      onClick={isRegister ? handleRegister : handleLogin}
    >
      {isRegister ? "Register" : "Login"}
    </button>


    {/* LINKS */}
    <div className="text-center">

      <p
        style={{ cursor: "pointer", color: "blue" }}
        onClick={() => setIsRegister(!isRegister)}
      >
        {isRegister ? "Already have account? Login" : "Create account"}
      </p>

      {!isRegister && (
        <p
          style={{ cursor: "pointer", color: "blue" }}
          onClick={() => setIsForgot(true)}
        >
          Forgot password?
        </p>
      )}

    </div>

  </div>

</div>


);
}

export default Login;
