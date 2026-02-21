import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        background: "rgb(133, 132, 132)",
        color: "white",
        height:'270px',
        padding: "40px 30px",
        marginTop: "30px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "30px",
        }}
      >
        {/* LOGO */}
        <div style={{ flex: "1 1 250px" }}>
          <h2 style={{ marginBottom: "10px",marginRight:'200px' }}>OmniCore Digital</h2>
          <p style={{ color: "#ccc",marginRight:'200px'}}>
            Your trusted online shopping partner.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div style={{ flex: "1 1 200px" }}>
          <h3 style={{ marginBottom: "10px" }}>Quick Links</h3>
          <ul style={{ listStyle: "none", padding: 0, color: "#b0adad" }}>
            <li><a href="/Mobile" style={{ color: "#ffffff", textDecoration: "none" }}>Mobiles</a></li>
            <li><a href="/Laptop" style={{ color: "#ffffff", textDecoration: "none" }}>laptops</a></li>
               <li><a href="/Airbudes" style={{ color: "#ffffff", textDecoration: "none" }}>Airbudes</a></li>
            <li><a href="/Watches" style={{ color: "#ffffff", textDecoration: "none" }}>Watches</a></li>
               <li><a href="/Cart" style={{ color: "#ffffff", textDecoration: "none" }}>Cart</a></li>
                 <li><a href="/Home" style={{ color: "#ffffff", textDecoration: "none" }}>Home</a></li>
            
          </ul>
        </div>

        {/* CONTACT */}
        <div style={{ flex: "1 1 200px" }}>
          <h3 style={{ marginBottom: "10px" }}>Contact Us</h3>
          <p style={{ color: "#ffffff" }}>Email:OmniCore@gmail.com</p>
          <p style={{ color: "#ffffff" }}>Phone: +91 6362002508</p>
        </div>
      </div>

      {/* COPYRIGHT */}
     
    </footer>
  );
};

export default Footer;
