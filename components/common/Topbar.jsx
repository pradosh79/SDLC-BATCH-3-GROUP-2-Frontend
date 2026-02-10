import mailImg from "/assets/HOME_PAGE/topbar/mail.svg";
import globalImg  from "/assets/HOME_PAGE/topbar/global.svg";
import locationImg from "/assets/HOME_PAGE/topbar/location.svg";
import facebookImg from "/assets/HOME_PAGE/topbar/facebook.svg";
import instagramImg from "/assets/HOME_PAGE/topbar/instagram.svg";
import linkedinImg from "/assets/HOME_PAGE/topbar/linkedin.svg";
import youtubeImg from "/assets/HOME_PAGE/topbar/youtube.svg";
import twitterImg  from "/assets/HOME_PAGE/topbar/twitter.svg";

const Topbar = () => {
  return (
    <>
        <div className="topbar-wrapper">
                    <div className="topbar-lft">
                        <ul className="topbar-info">
                            <li className="topbar-info-item">
                                <a href="#!" className="topbar-info-link">
                                    <figure>
                                        <img src={mailImg} alt="Mail"/>
                                    </figure>
                                    workify1234@gmail.com
                                </a>
                            </li>
                            <li className="topbar-info-item">
                                <a href="#!" className="topbar-info-link">
                                    <figure>
                                        <img src={globalImg} alt="Global"/>
                                    </figure>
                                    http://www.workify1234.in
                                </a>
                            </li>
                            <li className="topbar-info-item">
                                <a href="#!" className="topbar-info-link">
                                    <figure>
                                        <img src={locationImg} alt="Location"/>
                                    </figure>
                                    http://maps.app.goo.gl/CRhjyio74
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div className="topbar-rgt">
                        <ul className="topbar-social">
                            <li className="topbar-social-item">
                                <a href="#!" className="topbar-social-link">
                                    <figure>
                                        <img src={facebookImg} alt="Facebook"/>
                                    </figure>
                                </a>
                            </li>
                            <li className="topbar-social-item">
                                <a href="#!" className="topbar-social-link">
                                    <figure>
                                        <img src={instagramImg} alt="Instagram"/>
                                    </figure>
                                </a>
                            </li>
                            <li className="topbar-social-item">
                                <a href="#!" className="topbar-social-link">
                                    <figure>
                                        <img src={linkedinImg} alt="Linkedin"/>
                                    </figure>
                                </a>
                            </li>
                            <li className="topbar-social-item">
                                <a href="#!" className="topbar-social-link">
                                    <figure>
                                        <img src={youtubeImg} alt="Youtube"/>
                                    </figure>
                                </a>
                            </li>
                            <li className="topbar-social-item">
                                <a href="#!" className="topbar-social-link">
                                    <figure>
                                        <img src={twitterImg} alt="Twitter"/>
                                    </figure>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
    </>
  );
};

export default Topbar;
