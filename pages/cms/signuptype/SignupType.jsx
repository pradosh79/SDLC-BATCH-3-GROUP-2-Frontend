import { useNavigate } from "react-router-dom";
import "./sign_up.css";
import "bootstrap/dist/css/bootstrap.min.css";
import logoImg from "/assets/general_sign_up/logo.png";


const SignupType = () => {
  const navigate = useNavigate();

  const handleChange = (type) => {
    if (type === "client") {
      navigate("/signup/client");
    }
    if (type === "freelancer") {
      navigate("/signup/freelancer");
    }
  };

  return (
    <div className="signup-container">
    <div className="row">

      <div className=" col-100">
        <div className="card">

          <figure>
            <img src={logoImg} className="logo" alt="logo" loading="lazy"/>
          </figure>

          <div className="row options-row">
            <div className="col col-50">
            <div className="option">
                    <label className="user-type-option">
                    <input
                      type="radio"
                      name="userType"
                      onChange={() => handleChange("client")}
                    />
                    <span>
                      SEARCHING FOR EXPERTS TO<br />WORK ON MY PROJECT
                    </span>
                    </label>
            </div>             
            </div>
        
              <div className="col col-50">
                <div className="option">
                  <label className="user-type-option">
                  <input
                    type="radio"
                    name="userType"
                    onChange={() => handleChange("freelancer")}
                  />
                  <span>
                    I'M SEEKING FREELANCE<br />OPPORTUNITIES
                    </span>
                  </label>
                </div>
              </div>
                
              </div>
      
          
          <div className="user-type-footer">
         Already have an account?{" "}
        <span
           style={{ color: "#0b125a", cursor: "pointer" }}
           onClick={() => navigate("/login")}
         >
           Sign in
         </span>
       </div>

        </div>
      </div>

    </div>
  </div>
  );
};

export default SignupType;
