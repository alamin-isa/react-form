import React, { useState } from "react";
import "./Signup-LoginForm.css";

const SignupLoginForm = () => {
  const [action, setAction] = useState("Sign Up");

  return (
    <div>
      <div className="container">
        <div className="header">
          <div className="text">{action}</div>
          <div className="underline"></div>
        </div>
        <div className="inputs">
          {action === "Login" ? (
            <div></div>
          ) : (
            <div className="input">
              <input type="text" placeholder="Name" />
            </div>
          )}

          <div className="input">
            <input type="Email" placeholder="email" />
          </div>
          <div className="input">
            <input type="password" placeholder="Password" />
          </div>
        </div>
        {action === "Sign Up" ? (
          <div className="empty">
            Forgot Password? <span>Click here</span>
          </div>
        ) : (
          <div className="forgotPassword">
            Forgot Password? <span>Click here</span>
          </div>
        )}

        <div className="buttons">
          <div
            className={action === "Login" ? "button gray" : "button"}
            onClick={() => {
              setAction("Sign Up");
            }}
          >
            Sign Up
          </div>
          <div
            className={action === "Sign Up" ? "button gray" : "button"}
            onClick={() => {
              setAction("Login");
            }}
          >
            Login
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupLoginForm;
