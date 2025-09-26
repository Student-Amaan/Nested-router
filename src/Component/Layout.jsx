import React from "react";
import { Link, Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="bg-[url('data:image/jpeg;base64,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')] h-screen bg-cover">
      
        <nav>
          <div className="text-start  text-white text-4xl border-l-amber-400 font-extrabold ml-4 ">
            <h1>LOGO</h1>
          </div>
          <div className="text-center flex justify-center gap-9 text-2xl mt-5 bg-white/30 backdrop-blur-md text-white">
            <Link to="/Home">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/user">User</Link>
            <Link to="/userDetail">UserDetail</Link>
          </div>
          <div>
            <Outlet />
          </div>
        </nav>
      
    </div>
  );
}

export default Layout;
