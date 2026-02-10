//import React from "react";
import footerlogoImg from "/src/assets/footer/footer-logo.png";
import call02Img from "/src/assets/footer/call-02.svg";
import mailImg from "/src/assets/footer/mail-at-sign-01.svg";
import globalImg from "/src/assets/footer/global.svg";
import facebookImg from "/src/assets/footer/facebook-02.svg";
import instagramImg from "/src/assets/footer/instagram.svg";
import linkdinImg from "/src/assets/footer/linkedin-02.svg";
import youtubeImg  from "/src/assets/footer/youtube.svg";
import twitterImg from "/src/assets/footer/new-twitter.svg";
import androidImg from "/src/assets/footer/android.svg";
import appleImg from "/src/assets/footer/apple.svg";

const Footer = () => {
  return (
    <>
    <footer className="footer-section">
      <section className="footer-section sec footer-padding">
            <div className="container">
                <div className="container footer-top">
                    <div className="footer-col footer-brand">
                        <img src={footerlogoImg} alt="Workify Logo" className="footer-logo"/>
                        <div className="footer-icon">
                            <a href="#!">
                                <img src={call02Img} alt="icon" className="contact-icon"/> <span>+91 1234567890</span>
                            </a>
                            <a href="#!">
                                <img src={mailImg} alt="icon" className="contact-icon"/>
                                <span>workifly1234@gmail.com</span>
                            </a>

                            <a href="#!">
                                <img src={globalImg} alt="icon"
                                    className="contact-icon"/> <span>http://www.workify1234.in</span>
                            </a>
                        </div>

                        <div className="footer-social">
                            <span>Follow us :</span>
                            <a href="#!" className="social-icon"><img src={facebookImg} alt="social-icon"/></a>
                            <a href="#!" className="social-icon"><img src={instagramImg} alt="social-icon"/></a>
                            <a href="#!" className="social-icon"><img src={linkdinImg} alt="social-icon"/></a>
                            <a href="#!" className="social-icon"><img src={youtubeImg} alt="social-icon"/></a>
                            <a href="#!" className="social-icon"><img src={twitterImg} alt="social-icon"/></a>
                        </div>

                        <div className="footer-app">
                            <span>Mobile App :</span>

                            <span className="app-icon"><img src={androidImg} alt="social-icon"/></span>
                            <span className="app-icon"><img src={appleImg} alt="social-icon"/></span>
                        </div>
                    </div>


                    <div className="footer-col">
                        <p>Clients</p>
                        <ul>
                            <li><a href="#">Become a registered Client</a></li>
                            <li><a href="#">How to Hire</a></li>
                            <li><a href="#">Project Catalog</a></li>
                            <li><a href="#">Browse Freelance by Skill</a></li>
                            <li><a href="#">Business Plus</a></li>
                            <li><a href="#">Contract-to-hire</a></li>
                            <li><a href="#">Mini Workify Guide</a></li>
                        </ul>
                    </div>


                    <div className="footer-col">
                        <p>Freelancer</p>
                        <ul>
                            <li><a href="#">Become a registered Freelancer</a></li>
                            <li><a href="#">How to find work</a></li>
                            <li><a href="#">Project Management</a></li>
                            <li><a href="#">API for Developers</a></li>
                            <li><a href="#">Get Verified</a></li>
                            <li><a href="#">Community Hub</a></li>
                            <li><a href="#">Forum</a></li>
                            <li><a href="#">Events</a></li>
                        </ul>
                    </div>


                    <div className="footer-col">
                        <p>Company</p>
                        <ul>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">Partnerships</a></li>
                            <li><a href="#">Trust, Safety & Security</a></li>
                            <li><a href="#">Modern slavery statement</a></li>
                            <li><a href="#">Invite a Friend</a></li>
                        </ul>
                    </div>


                    <div className="footer-col">
                        <p>Resources</p>
                        <ul>
                            <li><a href="#">Help & Support</a></li>
                            <li><a href="#">Success Stories</a></li>
                            <li><a href="#">Mini Workify reviews</a></li>
                            <li><a href="#">Business cost calculator</a></li>
                            <li><a href="#">Blog</a></li>
                        </ul>
                    </div>

                </div>


                <div className="container footer-bottom">
                    <a href="#">Terms of Services</a>
                    <a href="#">Code of Conduct</a>
                    <a href="#">Copyright Policy</a>
                    <a href="#">Privacy Policy</a>
                    <a href="#">CA notice at Collection</a>
                    <a href="#">Your privacy Choices</a>
                    <a href="#">Accessibility</a>
                    
                </div>
                <div className="lower-footer">
                    <a href="">2015-2025 Workify™ Global LLC</a>
                </div>
            </div>
            
        </section>
    </footer>
    </>
  );
};

export default Footer;
