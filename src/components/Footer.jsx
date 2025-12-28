import React from "react";
import logo from "../assets/Logo.png";
export default function Footer() {
  return (
    <>
      <footer className="bg-white p-7">
        <div className="container">
          <div>
            <div className="flex justify-between items-center">
              <div className="flex gap-3 items-center">
                <img src={logo} className="w-10 h-10" alt="logo" />
                <h2 className="text-xl text-black font-semibold">Recipes</h2>
              </div>
              <div>
                <h2 className="text-xl text-blue-500 font-semibold">Route</h2>
              </div>
            </div>
          </div>
          <hr className="opacity-10 my-4" />
          <div className="flex justify-center items-center"> 
            <p className="text-center text-gray-500">© 2025 Nagy Osama™. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
