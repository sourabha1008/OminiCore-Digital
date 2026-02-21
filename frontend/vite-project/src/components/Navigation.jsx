import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const [openProfile, setOpenProfile] = useState(false);
  const [data, setData] = useState([]);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const navigate = useNavigate();

 
  useEffect(() => {
    const verify = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch("http://localhost:4000/profile", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        const result = await response.json();

        if (response.status === 401) {
          alert(result.message);
          return;
        }

        if (response.status === 200) {
          setData(result);
        }
      } catch (err) {
        console.error("Profile fetch error:", err);
      }
    };

    verify();
  }, [token]);

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          background: "rgb(203, 201, 201)",
          boxShadow: "0 4px 20px rgba(155, 153, 153, 0.4)",
          zIndex: 1000,
        }}
      >
       
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "18px 50px",
          }}
        >
          {/* LOGO */}
          <Link
            to="/"
            style={{
              fontSize: "28px",
              fontWeight: "700",
              textDecoration: "none",
              fontFamily: "Poppins, sans-serif",
              letterSpacing: "1px",
            }}
          >
            <span
              style={{
               background: "linear-gradient(90deg, #37b420, #05a923)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              OmniCore
            </span>{" "}
            <span style={{ color: "#000000", fontWeight: "400" }}>
              Digital
            </span>
          </Link>

          {/* SEARCH BAR */}
          <input
            type="text"
            placeholder="Search for products..."
            style={{
              width: "35%",
              padding: "10px 20px",
              borderRadius: "30px",
              border: "1px solid #aca9a9",
              outline: "none",
              background: "#fefdfd",
              color: "white",
              fontSize: "14px",
            }}
          />

          {/* RIGHT MENU */}
          <div
            style={{
              display: "flex",
              gap: "30px",
              alignItems: "center",
            }}
          >
            <Link
              to="/REG"
              style={{ textDecoration: "none", color: "#000000", fontWeight: "500", fontSize: "14px" }}
            >
              SignUp / In
            </Link>
            <Link
              to="/Cart"
              style={{ textDecoration: "none", color: "#000000", fontWeight: "500", fontSize: "14px" }}
            >
              Cart
            </Link>
            <Link
              to="/Addtocart"
              style={{ textDecoration: "none", color: "#000000", fontWeight: "500", fontSize: "14px" }}
            >
              AddToCart
            </Link>

   <div style={{ textAlign: "center", cursor: "pointer" }}>
  
  {/* Icon */}
  <div
    onClick={() => setOpenProfile(!openProfile)}
    style={{
      width: "45px",
      height: "45px",
      borderRadius: "16px",
      background: "linear-gradient(145deg,#ffffff,#e6e9f0)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "auto",
      boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
    }}
  >
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#334155"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 17l5-5-5-5"/>
      <path d="M21 12H9"/>
      <path d="M9 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4"/>
    </svg>
  </div>

  {/* Text Below Icon */}
  <div
    style={{
      marginTop: "8px",
      fontSize: "13px",
      fontWeight: "500",
      color: token ? "#16a34a" : "#64748b",
      letterSpacing: "0.3px"
    }}
  >
    {token ? "" : "Not logged yet"}
  </div>

</div>
          </div>
        </div>

        {/* CATEGORY MENU */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "60px",
            padding: "12px 0",
            borderTop: "1px solid #f1eeee",
            background: "#ffffff",
          }}
        >
       
          <Link to="/Mobile" style={{ textDecoration: "none", color: "#000000", fontWeight: "500", fontSize: "14px" }}>Mobile</Link>
          <Link to="/laptop" style={{ textDecoration: "none", color: "#000000", fontWeight: "500", fontSize: "14px" }}>Laptop</Link>
          <Link to="/Tv" style={{ textDecoration: "none", color: "#000000", fontWeight: "500", fontSize: "14px" }}>TV</Link>
          <Link to="/Airbudes" style={{ textDecoration: "none", color: "#000000", fontWeight: "500", fontSize: "14px" }}>AirBudes</Link>
          <Link to="/Watches" style={{ textDecoration: "none", color: "#000000", fontWeight: "500", fontSize: "14px" }}>Watches</Link>
        </div>
      </nav>

      {/* SPACER */}
      <div style={{ height:  "45px"}}></div>

      {/* BACKDROP */}
      {openProfile && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100vh",
            background: "rgba(0,0,0,0.4)",
            zIndex: 999,
          }}
          onClick={() => setOpenProfile(false)}
        />
      )}

      {/* PROFILE PANEL */}
      {openProfile && (
        <div
          style={{
            position: "fixed",
            top: "100px",
            right: "40px",
            width: "260px",
            background: "#393838",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 6px 20px rgba(0,0,0,0.5)",
            zIndex: 1001,
            color: "white",
          }}
        >
          <h4>My Account</h4>

          {token ? (
            <>
              {data.map((d, index) => (
                <div key={index}>
                  <p>User: {d.name}</p>
                  <p>Email: {d.email}</p>
                  <hr style={{ borderColor: "#333" }} />
                  <button
                    style={{
                      padding: "8px 15px",
                      borderRadius: "8px",
                      border: "none",
                      background: "#00C853",
                      color: "black",
                      cursor: "pointer",
                      fontWeight: "600",
                    }}
                    onClick={() => {
                      localStorage.removeItem("token");
                      setToken(null);
                    }}
                  >
                    Logout
                  </button>
                </div>
              ))}
            </>
          ) : (
            <>
              <h5>User not logged in</h5>
              <button
                style={{
                  padding: "8px 15px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#00C853",
                  color: "black",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
                onClick={() => {
                  navigate("/REG");
                  setOpenProfile(false);
                }}
              >
                Login here
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}

export default Navbar;
