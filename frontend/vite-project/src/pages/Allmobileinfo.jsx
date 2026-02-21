import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Allmobileinfo() {
  const { state } = useLocation();
  const brand = state?.brand;
  const navigate = useNavigate();

  const [data, setData] = useState([]);

  useEffect(() => {
    fetchMobiles();
  }, []);

  const fetchMobiles = async () => {
    const response = await fetch("http://localhost:4000/Mobile");
    const result = await response.json();

    if (response.status === 200) {
      const filtered = brand
        ? result.filter(item => item.brand === brand)
        : result;

      setData(filtered);
    }
  };

  if (!data.length) {
    return <p style={{ textAlign: "center", marginTop: "40px" }}>Loading...</p>;
  }

  return (
    <div style={{ width: "92%", margin: "auto" }}>
      <h2 style={{ margin: "20px 0" }}>
        {brand} Phones
      </h2>

      {data.map((item, index) => {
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
            {/* IMAGE */}
            <img
              onClick={() =>
                navigate("/imginfo", { state: { item, Rdata: data } })
              }
              src={`http://localhost:4000/imges/${item.imgfile}`}
              alt={item.productname}
              style={{
                width: "150px",
                height: "200px",
                objectFit: "contain",
                cursor: "pointer",
              }}
            />

            {/* DETAILS */}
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
                {item.content?.split(",").map((point, i) => (
                  <li key={i}>{point.trim()}</li>
                ))}
              </ul>
            </div>

            {/* PRICE */}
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

export default Allmobileinfo;
