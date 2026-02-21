import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import REG from '../pages/REG.jsx';



function Otppage({email,goBack}) {
    const [otp, setOtp] = useState("");
    const navigate=useNavigate();
  let varify=async()=>{
     let response = await fetch("http://localhost:4000/verifiction", {
      method: "POST",   
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({userotp:otp,useremail:email})
      })
    let result=await response.json();
    if(response.status===400){
      alert(result.message)
       setOtp("");
    }
 if (result.message === "signin successfully") {
      setOtp("");
      alert("Signup successful!");
      navigate("/signup")
    }}
  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
          alignItems: "center",
        background: "#f5f5f5",
      }}
    >
      <div
        style={{
          width: "380px",
          padding: "30px",
          background: "white",
          borderRadius: "15px",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            marginBottom: "20px",
            fontSize: "28px",
            fontWeight: "600",
            color: "#222",
          }}
        >
          Enter OTP
        </h2>

        <p style={{ marginBottom: "15px", color: "#555" }}>
          Please enter the 6-digit code sent to your email.
        </p>

        <input
        onChange={(e)=>setOtp(e.target.value)}
          maxLength={6}
          type="text"
          name="namet"
          placeholder="______"
          style={{
            width: "100%",
            padding: "12px",
            fontSize: "22px",
            letterSpacing: "10px",
            textAlign: "center",
            borderRadius: "8px",
            border: "1px solid #ccc",
            outline: "none",
            marginBottom: "20px",
          }}
        />

        <button onClick={varify}
          style={{
            
            width: "100%",
            padding: "12px",
            background: "black",
            color: "white",
            fontSize: "16px",
            fontWeight: "600",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
          }}
        >
          VERIFY OTP
        </button>

        <p style={{ marginTop: "15px", color: "#555" }}>
          Didn’t receive the code?{""}
          <span style={{ color: "blue", cursor: "pointer" }} onClick={goBack}>Resend</span>
        </p>
      </div>
    </div>
  );
}
export default Otppage;

