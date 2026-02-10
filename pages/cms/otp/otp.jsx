import { useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../../../src/App.css";
import "./OTP.css";
import "bootstrap/dist/css/bootstrap.min.css";

const OtpVerification = () => {
  
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email || ""; // ✅ GET EMAIL HERE
    
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputsRef = useRef([]);

  const handleChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return; // allow only digits

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input
    if (value && index < 5) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handleVerify = () => {
    const enteredOtp = otp.join("");
    if (enteredOtp.length !== 6) {
      alert("Please enter 6-digit OTP");
      return false;
    }

    console.log("Entered OTP:", enteredOtp);
    // TODO: Call your API here
    navigate("/congratulation"); // if using react-router
  };

  const handleResend = () => {
    alert("OTP resent!");
    // TODO: Call resend OTP API
  };

  return (
    <div className="overlay">
      <div className="card_content">
        <div className="otp-container">
          {/* Close Button */}
          <h2>
            We sent a 6-digit OTP to <span>{email}</span>
          </h2>

          <div className="card">
            <div className="otp-inputs">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  type="password"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleChange(e.target.value, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  ref={(el) => (inputsRef.current[index] = el)}
                />
              ))}
            </div>

            <button className="verify-btn" onClick={handleVerify}>
              Verify OTP
            </button>

            <button className="resend" onClick={handleResend}>
              Resend OTP
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtpVerification;
