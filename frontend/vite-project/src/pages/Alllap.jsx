import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Alllap() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const list = state?.list || [];
  const brand = state?.brand || "Laptops";

  if (!list.length) {
    return (
      <p style={{ textAlign: "center", marginTop: "40px" }}>
        No laptops found
      </p>
    );
  }

  return (
    <div style={{ width: "92%", margin: "auto" }}>
      <h2 style={{ margin: "20px 0" }}>
        {brand} Laptops
      </h2>

      {list.map((item, index) => {
        const rating = parseFloat(item.rating);

        return (
          <div
            key={index}
            style={{
              display: "flex",
              gap: "25px",
              padding: "20px",
              borderBottom: "1px solid #e0e0e0",
            }}
          >
            <img
              onClick={() =>
                navigate("/imginfo", {
                  state: { item, Rdata:list }
                })
              }
              src={`http://localhost:4000/imges/${item.imgfile}`}
              style={{
                width: "150px",
                height: "200px",
                objectFit: "contain",
                cursor: "pointer",
              }}
            />

            <div style={{ flex: 2 }}>
              <h3>{item.productname}</h3>

              {!isNaN(rating) && (
                <div
                  style={{
                    background: "#388e3c",
                    color: "#fff",
                    padding: "3px 8px",
                    borderRadius: "4px",
                    fontSize: "13px",
                    display: "inline-block",
                  }}
                >
                  ⭐ {rating.toFixed(1)}
                </div>
              )}

              <ul style={{ paddingLeft: "18px", marginTop: "10px" }}>
                {item.content?.split(",").map((p, i) => (
                  <li key={i}>{p.trim()}</li>
                ))}
              </ul>
            </div>

            <div style={{ width: "180px", textAlign: "right" }}>
              <h2>₹{item.price}</h2>
              <p style={{ color: "red" }}>Only few left</p>
              <p style={{ color: "#388e3c" }}>
                Upto ₹60,400 Off on Exchange
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Alllap;
