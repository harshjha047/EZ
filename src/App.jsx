import React from "react";
import { Outlet } from "react-router-dom";
import NavBar from "./Components/Nav/NavBar";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
    <div className="bg-[#ffe3da] min-h-screen">
      <Toaster/>
      <NavBar />
      <Outlet />
      </div>
    </>
  );
}

export default App;
