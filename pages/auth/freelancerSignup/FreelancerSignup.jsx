import { useEffect, useState } from "react";
import { useGoogleLogin } from "@react-oauth/google";
//import FacebookLogin from "react-facebook-login/dist/facebook-login-render-props";
import "./freeliance-signup.css";
import "bootstrap/dist/css/bootstrap.min.css";
import pictureImg from "/src/assets/freelance_sign_up/picture.png";
import logoImg from "/src/assets/freelance_sign_up/logo.png";
import { useNavigate } from "react-router-dom";

//import axios from "axios";

const FreelancerSignup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const navigate = useNavigate();
  const [googleLoading, setGoogleLoading] = useState(false);

  const [days, setDays] = useState([]);
  const [months, setMonths] = useState([]);
  const [years, setYears] = useState([]);
  const [loading, setLoading] = useState(false);
  const [facebookLoading, setFacebookLoading] = useState(false);


  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    day: "",
    month: "",
    year: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    subscribe: false,
  });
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
  // Populate DOB dropdowns
  useEffect(() => {
    setDays(Array.from({ length: 31 }, (_, i) => i + 1));

    setMonths([
      { label: "Jan", value: 1 },
      { label: "Feb", value: 2 },
      { label: "Mar", value: 3 },
      { label: "Apr", value: 4 },
      { label: "May", value: 5 },
      { label: "Jun", value: 6 },
      { label: "Jul", value: 7 },
      { label: "Aug", value: 8 },
      { label: "Sep", value: 9 },
      { label: "Oct", value: 10 },
      { label: "Nov", value: 11 },
      { label: "Dec", value: 12 },
    ]);

    const currentYear = new Date().getFullYear();
    const yearArr = [];
    for (let i = currentYear; i >= 1950; i--) {
      yearArr.push(i);
    }
    setYears(yearArr);
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  if (formData.password !== formData.confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  try {
    setLoading(true);

    //const res = await axios.post("http://localhost:5000/api/auth/register", formData);
    
    const res = {
    data: {
      success: true,
      message: "Mock success"
    }
  };
    console.log("Backend response:", res.data);

    if (res.data.success) {
      // Redirect to OTP page and pass email
      navigate("/otp", { state: { email: formData.email } });
    } else {
      alert(res.data.message || "Registration failed");
    }

  } catch (error) {
    console.error("Register error:", error);
    alert("Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};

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
    <>
      <div className="freeliance-signup-container">
  <div className="container">
    <div className="row auth-box">
      
      {/* LEFT SIDE */}
      <div className="col col-50 col-sm-100">
        <div className="left-panel">
          <img src={logoImg} className="logo-img" alt="logo" />
          <img src={pictureImg} alt="illustration" />
        </div>
      </div>

      {/* FORM SIDE */}
      <div className="col col-50 col-sm-100">
        <div className="right-panel">
          <h2 className="title">Create your Account</h2>

          <form method="post" onSubmit={handleSubmit}>

            <div className="row">
              <div className="col-50">
                <label>First Name*</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-50">
                <label>Last Name*</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <label>Date of Birth*</label>
            <div className="dob">
              <select name="day" value={formData.day} onChange={handleChange} required>
                <option value="">Day</option>
                {days.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>

              <select name="month" value={formData.month} onChange={handleChange} required>
                <option value="">Month</option>
                {months.map((m) => (
                  <option key={m.value} value={m.value}>{m.label}</option>
                ))}
              </select>

              <select name="year" value={formData.year} onChange={handleChange} required>
                <option value="">Year</option>
                {years.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>

            <label>Contact No*</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <label>Email ID*</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Create Password*</label>
            <div className="password-box">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <i
                className={`fa ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
                onClick={() => setShowPassword((p) => !p)}
              ></i>
            </div>

            <label>Retype Password*</label>
            <div className="password-box">
              <input
                type={showConfirm ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
              <i
                className={`fa ${showConfirm ? "fa-eye-slash" : "fa-eye"}`}
                onClick={() => setShowConfirm((p) => !p)}
              ></i>
            </div>

            {/* ✅ FIXED CHECKBOX */}
            <label className="checkbox">
              <input
                type="checkbox"
                name="subscribe"
                checked={formData.subscribe}
                onChange={handleChange}
              />
              <span className="custom-checkbox"></span>
              Send me emails if there are any new updates
            </label>

            <div className="privacy">
              By signing up, you agree to the <a href="#!">Workify Privacy Statement</a>
            </div>

            <button type="submit" className="register-btn">Register</button>
          

            {/* OR */}
            <div className="or-line"><span>Or</span></div>
<div className="social">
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
            

          </form>
        </div>
      </div>

    </div>
  </div>
</div>
    </>
   );
};

export default FreelancerSignup;