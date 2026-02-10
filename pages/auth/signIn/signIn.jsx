//import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./freelance-sign-in.css";
import "/src/App.css";
import { useGoogleLogin } from "@react-oauth/google";
import pictureImg from "/src/assets/freelance_sign_up/picture.png";
import logoImg from "/src/assets/freelance_sign_up/logo.png";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Signin = () => {
     const [googleLoading, setGoogleLoading] = useState(false);
     const [facebookLoading, setFacebookLoading] = useState(false);
     const navigate = useNavigate();
     

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Call your login API here
    console.log("Sign in submitted");
  };
 const handleFacebookLogin = () => {
    if (!window.FB) {
      alert("Facebook SDK not loaded");
      return;
    }

    setFacebookLoading(true); // ✅ start loading

    window.FB.login(
      function (response) {
        if (response.authResponse) {
          // Do your API call here...

          // After success:
          setFacebookLoading(false); // ✅ stop loading
          navigate("/otp");
        } else {
          setFacebookLoading(false); // ✅ stop loading if cancelled
        }
      },
      { scope: "public_profile,email" }
    );
  };
     // ✅ GOOGLE LOGIN
// ✅ GOOGLE LOGIN
  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        setGoogleLoading(true);

        console.log("Google Token:", tokenResponse);

        // 🔹 Get user info from Google
        const userInfoRes = await fetch(
          "https://www.googleapis.com/oauth2/v3/userinfo",
          {
            headers: {
              Authorization: `Bearer ${tokenResponse.access_token}`,
            },
          }
        );

        const userInfo = await userInfoRes.json();
        console.log("Google User:", userInfo);

        // 🔹 Send to backend (optional)
        // await API.post("/auth/google", userInfo);

        // 🔹 Redirect to OTP page
        navigate("/otp", { state: { email: userInfo.email } });

      } catch (err) {
        console.error("Google login error:", err);
        alert("Google login failed");
      } finally {
        setGoogleLoading(false);
      }
    },
    onError: () => {
      alert("Google Login Failed");
    },
  });

  return (
    <section className="client-section">
      <div className="clientsignin-container">
        <div className="client-cntn">
          <div className="row">
            {/* Left Side */}
            <div className="col col-50">
              <div className="client-space">
                <div className="client-logo">
                  <a href="#">
                    <img
                      src={logoImg}
                      alt="logo"
                    />
                  </a>
                </div>
                <div className="client-deal">
                  <a href="#">
                    <img
                      src={pictureImg}
                      alt="png"
                    />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Side */}
            <div className="col col-50">
              <div className="client-form-wrapper">
                <h2>Let’s Start</h2>
                <p className="sub-text">As a Freelancer</p>

                <form onSubmit={handleSubmit}>
                  <label>Registered Phone no./ Email ID*</label>
                  <input type="text" placeholder="" />

                  <label>Password*</label>
                  <input type="password" placeholder="" />

                  <div className="forgot">
                    <a href="#">Forgot password</a>
                  </div>

                  <p className="signup-text">
                    New to our platform? <a href="#">Sign Up</a>
                  </p>

                  <div className="remember">
                    <input type="checkbox" defaultChecked />
                    <label>signed in</label>
                  </div>

                  <button type="submit" className="signin-btn">
                    Sign In
                  </button>
                    {/* OR */}
                <div className="or-line">
                  <span>Or</span>
                </div>

<div className="social-btns">
{/* ✅ GOOGLE LOGIN BUTTON */}
            <button
        type="button"
        className="social google"
        onClick={() => googleLogin()}
        disabled={googleLoading}
      >
        {googleLoading ? "Signing in..." : "Continue with Google"}
            </button>

            {/* ✅ FACEBOOK LOGIN */}
                <button
                type="button"
                className="social facebook"
                onClick={handleFacebookLogin}
                disabled={facebookLoading}
                >
                {facebookLoading ? "Signing in..." : "Continue with Facebook"}
                <img
                src="https://cdn-icons-png.flaticon.com/512/124/124010.png"
                alt="facebook"
                />
                </button>
</div>
            

                  <div className="back-link">
                    <a href="#">Back</a>
                  </div>
                </form>
              </div>
            </div>
            {/* End Right Side */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Signin;
