import React, { useState } from "react";
import Otppage from "../components/otp.jsx";
import { useNavigate } from "react-router-dom";

function REG() {
  let [signin,setsignin]=useState({name: "",
 
  email: "",
  password: "",
  city: "",
  gender: ""});
let [otp,setotp]=useState(false);
  const userdata = (e) => {
  const { name, value } = e.target;

  setsignin(prev => ({
    ...prev,
    [name]: value
  }));
};
let handlersubmit=async(e)=>{
  e.preventDefault();

    let response = await fetch("http://localhost:4000/Signin", {
      method: "POST",   
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(signin)
    });
    let data=await response.json();
if (response.status===200) {
 alert(data.message)
}
else{
   alert(data.message)
   setotp(true)
  
}
}

let navigate=useNavigate();
  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
        padding: "20px",
      }}
    >
      {
        otp===false?<>   
         <form onSubmit={handlersubmit}
        style={{
          background: "white",
          width: "380px",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "10px",
            fontSize: "28px",
            fontWeight: "600",
          }}
        >
          SIGN IN
        </h2>

        {/* NAME */}
        <label style={{ fontWeight: "500" }}>Name</label>
        <input
        onChange={userdata}
        name='name'
          type="text"
          placeholder="Enter Name"
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "15px",
          }}
        />

        {/* EMAIL */}
        <label style={{ fontWeight: "500" }}>Email</label>
        <input
          onChange={userdata}
        name='email'
          type="email"
          placeholder="Enter Email"
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "15px",
          }}
        />

        {/* PASSWORD */}
        <label style={{ fontWeight: "500" }}>Password</label>
        <input
          onChange={userdata}
        name='password'  
          type="password"
          placeholder="Enter Password"
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "15px",
          }}
        />

        {/* GENDER */}
        <label style={{ fontWeight: "500" }}>Gender</label>
        <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          <label>
            <input type="radio" name="gender" value="female"  onChange={userdata}
     /> Female
          </label>

          <label>
            <input type="radio" name="gender" value="male"  onChange={userdata}/> Male
          </label>
        </div>

           <p style={{}}>
                    Already have an account?
                    <span style={{ color: "blue", cursor: "pointer" }} onClick={() => navigate('/Signup')}> Login Here</span>
                </p>
        <button
          type="submit"
          style={{
            marginTop: "5px",
            padding: "12px",
            background: "rgb(51, 191, 84)",
            color: "white",
            fontSize: "16px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
        SENT OTP
        </button>
      </form></>:<><Otppage email={signin.email} goBack={()=>setotp(false)}/></>

      }
 
    </div>
  );
}

export default REG;
