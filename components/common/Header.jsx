//import React from "react";
import Navbar from "./Navbar";
import Topbar from "./Topbar"

const Header = () => {
  return (
    <>
          <header>
        <div className="topbar">
            <div className="container">
                <Topbar/>
            </div>
        </div>
      <Navbar />
    </header>
    </>    
  );
};

export default Header;
