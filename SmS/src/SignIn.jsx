// src/SignIn.jsx
import React from "react";
import { GoogleLogin } from "@react-oauth/google";
import {jwtDecode} from "jwt-decode";

function SignIn({ onLogin }) {
  const handleSuccess = (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential);
      console.log("User Info:", decoded);
      onLogin(decoded); 
    } catch (error) {
      console.error("Decoding error:", error);
    }
  };

  const handleError = () => {
    console.error("Login Failed");
    alert("Login failed. Please try again.");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f0f2f5",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div
        style={{
          padding: "40px",
          backgroundColor: "#fff",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          textAlign: "center",
          width: "350px",
        }}
      >
        <h1 style={{ marginBottom: "10px", fontSize: "28px", fontWeight: "600" }}>
          Welcome
        </h1>
        <p style={{ marginBottom: "30px", color: "#555" }}>
          Sign in with your Google account to continue
        </p>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <GoogleLogin onSuccess={handleSuccess} onError={handleError} />
        </div>
      </div>
    </div>
  );
}

export default SignIn;
