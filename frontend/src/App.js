import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import "./App.css";
import Home from "./pages/Home";
import AppDetails from "./pages/AppDetails";
import Login from "./pages/Login";
import { Toaster } from "react-hot-toast";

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
          <Route path="/login" element={<Login />} />   {/* ✅ THIS WAS MISSING */}
          <Route path="/app/:id" element={<AppDetails />} />
        </Routes>

      </BrowserRouter>
    </>
  );
}

export default App;