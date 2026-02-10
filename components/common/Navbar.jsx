//import { useState } from "react";
//import logoImg from "./../../src/public/assets/HOME_PAGE/logo/logo.svg";
import logoImg from "/assets/HOME_PAGE/logo/logo.svg";

const Navbar = () => {
  //const [open, setOpen] = useState(false);

  return (
    <>
      <div className="navbar">
            <div className="container">
                <nav>
                    <a href="index.html" className="navbar-brand">
                        <img src={logoImg} alt="logo" />
                    </a>

                    
                    <div className="navbar-menu" id="navbarMenu">
                        <ul className="navlist">
                            <li className="nav-item"><a href="#!" className="navlink">Home</a></li>
                            <li className="nav-item">
                                <a href="#!" className="navlink">About Us</a>
                            </li>

                            <li className="nav-item">
                                <a href="#!" className="navlink">
                                    Hire Talent
                                    <svg width="14" height="8" viewBox="0 0 14 8" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M12.75 0.750111C12.75 0.750111 8.3311 6.75006 6.75 6.75006C5.1688 6.75006 0.75 0.750061 0.75 0.750061"
                                            stroke="#0B125A" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </a>
                                <ul className="dropdown-navlist">
                                    <li className="dd-navitem">
                                        <a href="#!" className="dd-navlink">Graphic & Creative Designer</a>
                                    </li>
                                    <li className="dd-navitem">
                                        <a href="#!" className="dd-navlink">Developement & IT</a>
                                    </li>
                                    <li className="dd-navitem">
                                        <a href="#!" className="dd-navlink">Admin & Support</a>
                                    </li>
                                    <li className="dd-navitem">
                                        <a href="#!" className="dd-navlink">Digital Marketing</a>
                                    </li>
                                    <li className="dd-navitem">
                                        <a href="#!" className="dd-navlink">Writing & Content</a>
                                    </li>
                                    <li className="dd-navitem">
                                        <a href="#!" className="dd-navlink">AI & Emerging Tech</a>
                                    </li>
                                    <li className="dd-navitem">
                                        <a href="#!" className="dd-navlink">Video, Audio & Animation</a>
                                    </li>
                                    <hr />
                                    <li className="dd-navitem">
                                        <a href="#!" className="dd-navlink">Explore More</a>
                                    </li>
                                    <li className="dd-navitem">
                                        <a href="#!" className="dd-navlink">Book Consultation</a>
                                    </li>
                                </ul>
                            </li>

                            <li className="nav-item">
                                <a href="#!" className="navlink">
                                    Find Work
                                    <svg width="14" height="8" viewBox="0 0 14 8" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M12.75 0.750111C12.75 0.750111 8.3311 6.75006 6.75 6.75006C5.1688 6.75006 0.75 0.750061 0.75 0.750061"
                                            stroke="#0B125A" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </a>
                                <ul className="dropdown-navlist">
                                    <li className="dd-navitem">
                                        <a href="#!" className="dd-navlink">Graphic & Creative Designer</a>
                                    </li>
                                    <li className="dd-navitem">
                                        <a href="#!" className="dd-navlink">Developement & IT</a>
                                    </li>
                                    <li className="dd-navitem">
                                        <a href="#!" className="dd-navlink">Admin & Support</a>
                                    </li>
                                    <li className="dd-navitem">
                                        <a href="#!" className="dd-navlink">Digital Marketing</a>
                                    </li>
                                    <li className="dd-navitem">
                                        <a href="#!" className="dd-navlink">Writing & Content</a>
                                    </li>
                                    <li className="dd-navitem">
                                        <a href="#!" className="dd-navlink">AI & Emerging Tech</a>
                                    </li>
                                    <li className="dd-navitem">
                                        <a href="#!" className="dd-navlink">Video, Audio & Animation</a>
                                    </li>
                                    <hr />
                                    <li className="dd-navitem">
                                        <a href="#!" className="dd-navlink">Explore More</a>
                                    </li>
                                    <li className="dd-navitem">
                                        <a href="#!" className="dd-navlink">Book Consultation</a>
                                    </li>
                                </ul>
                            </li>
                            <li className="nav-item">
                                <a href="#!" className="navlink">Pricing</a>
                            </li>
                            <li className="nav-item"><a href="#!" className="navlink">Blogs</a></li>
                            <li className="nav-item">
                                <a href="/contact" className="navlink">Contact Us</a>
                            </li>
                        </ul>
                    </div>

                    <div className="navbar-actions">
                        <ul className="navbar-action-btns">
                            <li className="navbar-btns">
                                <a href="/login" className="btn btn-primary">Sign In</a>
                            </li>
                            <li className="navbar-btns">
                                <a href="/usertype" className="btn btn-secondary">Sign Up</a>
                            </li>

                            
                            <li>
                                <button className="menu-btn" id="menuBtn" aria-label="Open menu">
                                    <i className="fa-solid fa-bars"></i>
                                </button>
                            </li>
                        </ul>
                    </div>
                </nav>
            </div>
        </div>

    </>
  );
};

export default Navbar;
