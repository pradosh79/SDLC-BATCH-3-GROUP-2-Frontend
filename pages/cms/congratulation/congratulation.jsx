import "../styles/global.css";
import "../styles/congratulation.css";
import "bootstrap/dist/css/bootstrap.min.css";
import brandLogo from "../public/assets/congratulation/brandlogo.png"; // adjust path as needed
import { Navigate, useNavigate } from "react-router-dom";

const Congratulation = () => {
  const navigate = useNavigate();

  const handleStart = () => {
    Navigate("/freelancer-sign-in"); // change route as per your app
  };

  return (
    <section>
      <div className="container">
        <div className="card">
          <div className="card-inner">
            <div className="logo">
              <img src={brandLogo} alt="brandlogo" />
            </div>

            <div className="content">
              <h2>Congratulation, your account has been created.</h2>

              <button className="experience-btn" onClick={handleStart}>
                Start your experience!
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Congratulation;
