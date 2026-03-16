import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import "./App.css";
import Home from "./pages/Home";
import AppDetails from "./pages/AppDetails";
import Login from "./pages/Login";
import { Toaster } from "react-hot-toast";
import OwnerDashboard from "./pages/OwnerDashboard";


function App() {
  return (
    <>
      {/* TOASTER */}
      <Toaster
        position="bottom-right"
        reverseOrder={false}
        toastOptions={{
          duration: 2000,
          style: {
            background: "#333",
            color: "#fff",
            fontWeight: "500",
          },
        }}
      />

      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />   
          <Route path="/app/:id" element={<AppDetails />} />
          <Route path="/owner" element={<OwnerDashboard />} />
        </Routes>

      </BrowserRouter>
    </>
  );
}

export default App;