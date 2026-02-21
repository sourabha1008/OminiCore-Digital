import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
    let [signup, setsigup] = useState({ email: '', password: '' });

    let navigate = useNavigate();

    let userdata = (e) => {
        let { name, value } = e.target;
        setsigup(pre => ({ ...pre, [name]: value }));
    }
    let signupUser = async (e) => {
        e.preventDefault();
        let response = await fetch("http://localhost:4000/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(signup)
        });
        let result = await response.json();
        if (response.status === 400) {
            alert(result.message)
             
        }

       if (response.status === 200) {
      alert(result.message)
     localStorage.setItem("token", result.token)
     localStorage.setItem("role", result.role)
       }
    }

    
    const styles = {
        container: {
            minHeight: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "#f3f3f3",
            padding: "20px",
        },
        box: {
            background: "white",
            padding: "30px",
            width: "100%",
            maxWidth: "380px",
            borderRadius: "15px",
            boxShadow: "0 5px 20px rgba(0,0,0,0.15)",
        },
        title: {
            textAlign: "center",
            marginBottom: "25px",
            fontSize: "26px",
            color: "#333",
        },
        form: {
            display: "flex",
            flexDirection: "column",
            gap: "15px",
        },
        input: {
            padding: "12px",
            fontSize: "16px",
            border: "1px solid #ccc",
            borderRadius: "10px",
            outline: "none",
            transition: "0.25s",
        },
        button: {
            padding: "12px",
            fontSize: "17px",
            fontWeight: "bold",
            background: "rgb(51, 191, 84)",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            transition: "0.25s",
        },
        smallText: {
            textAlign: "center",
            marginTop: "15px",
            color: "#555",
        },
        loginText: {
            color: "#007bff",
            cursor: "pointer",
            fontWeight: 600,
        },
    };

    return (
        <div style={styles.container}>
            <div style={styles.box}>
                <h2 style={styles.title}>Sign Up Here</h2>

                <form style={styles.form} onSubmit={signupUser}>
                    <input name='email' type="email" placeholder="Email Address" style={styles.input} onChange={userdata} />
                    <input name='password' type="password" placeholder="Password" style={styles.input} onChange={userdata} />

                    <button style={styles.button} type="submit">Sign Up</button>
                </form>


            </div>
        </div>
    );
}
export default Signup;