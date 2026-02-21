import React, { useState } from 'react';
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function Imginfo() {
  
  let navigator = useNavigate();
  const { state } = useLocation();
 if (!state || !state.item || !state.Rdata) {
  return <h2>Product not found</h2>;
}

const { item, Rdata } = state;

const similer = Rdata.filter(
  (a) => a.brand === item.brand && a.productID !== item.productID
);
const dis = Rdata.filter(
  (a) => a.brand !== item.brand && a.productID !== item.productID
);

  const [pho, setpho] = useState("");
  useEffect(() => {
  setpho(`http://localhost:4000/imges/${item.imgfile}`);
}, [item]);

  if (!state || !state.item) {
    return <h2>Product not found</h2>;
  }


  const img = ["c1.png", "c2.png", "c1.png", "c2.png"];
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const totalStars = 5;

  const handleClick = (value) => {
    setRating(value);
  };
  let data = (data) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let exist = cart.find((item) => item.productID === data.productID)
    if (exist) {
      exist.qty += 1;
    }
    else {
      cart.push({ ...data, qty: 1 })
    }
    localStorage.setItem("cart", JSON.stringify(cart));
  }
  return (
    <div>
      <div>
        <div style={{ width: '98%', height: '630px', display: 'flex', boxShadow: "0 4px 10px rgba(0,0,0,0.2)", marginLeft: "15px", marginTop: "10px" }}>
          <div style={{ width: "40%", height: '400px' }}>
            <img
              style={{
                width: "100%",
                height: "100%",
                margin: "10px",
                paddingBottom: "10px",
                borderRadius: "20px",
                border: "2px solid #ccc",
                objectFit: "contain"
              }}
              src={pho}
            />
            <div style={{ width: '30%', height: '100px', display: 'flex' }}>
              {img.map((img, index) => (
                <img
                  key={index}
                  style={{ width: '80px', height: '80px', marginLeft: '30px', borderRadius: '10px' }}
                  src={`/${img}`}
                  onClick={() => setpho(`/${img}`)}
                />
              ))}
            </div>
           
          </div>

          <div style={{ width: "70%", height: '100%', overflowY: "auto" }}>
            <div style={{ paddingLeft: '70px', fontFamily: 'unset', fontSize: '25px', fontWeight: "bold", marginTop: '30px' }}>
              {item.productname}
            </div>

            {/* STAR RATING */}
            <div style={{ display: "flex", gap: "5px", alignItems: "center", paddingLeft: '70px', marginTop: '10px' }}>
              {[...Array(totalStars)].map((_, i) => {
                const starValue = i + 1;
                return (
                  <span
                    key={i}
                    style={{
                      fontSize: "2rem",
                      color: starValue <= (hover || rating) ? "gold" : "gray",
                      cursor: "pointer",
                      transition: "color 0.2s",
                    }}
                    onClick={() => handleClick(starValue)}
                    onMouseEnter={() => setHover(starValue)}
                    onMouseLeave={() => setHover(0)}
                  >
                    ★
                  </span>

                  
                );
              })}

              <span style={{ marginLeft: "10px", fontSize: "1rem" }}>
                {rating} / {totalStars}
              </span>
            </div>
             <div style={{display:'flex'}}>
<div style={{ display: 'flex', gap: "" }}>

  <div style={{ display: 'flex' }}>
             <div
  style={{
    paddingLeft: "70px",
    marginTop: "30px",
    display: "flex",
    alignItems: "center",
    gap: "15px",
    flexWrap: "wrap"
  }}
>

  {/* PRICE */}
  <div style={{
    fontSize: "28px",
    fontWeight: "700",
    color: "#111827"
  }}>
    ₹{item.price}
  </div>

  {/* TAX TEXT */}
  <div style={{
    fontSize: "14px",
    color: "#6b7280"
  }}>
    Inclusive of all taxes
  </div>

  {/* DISCOUNT BADGE */}
  {item.discount && (
    <div style={{
      background: "#16a34a",
      color: "#fff",
      padding: "4px 10px",
      borderRadius: "6px",
      fontSize: "13px",
      fontWeight: "600"
    }}>
      {item.discount} OFF
    </div>
  )}

</div><br />
            </div>
              <button onClick={() => data(item)} style={{
                backgroundColor: "#f9a853",
                marginLeft: "180px",
                color: "#fff",
                borderRadius: "5px",
                width: "140px",
                height: "44px",
                fontSize: "15px",
                fontWeight: "700",
                border: "none",
                cursor: "pointer",
                marginTop: "20px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
              }}>🛒 Add to Cart</button>
              <button onClick={() => navigator('/cart')} style={{
                backgroundColor: "#6f5ef1",
                marginLeft: "50px",
                color: "#fff",
                borderRadius: "5px",
                width: "150px",
                marginTop: "20px",
                height: "44px",
                fontSize: "15px",
                fontWeight: "700",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
              }}>To Cart Page</button></div>

             </div>
            <br></br><br></br>
            <h5 style={{ paddingLeft: '70px', fontFamily: 'unset', fontSize: '20px' }}>About Product:</h5>
            <ul style={{ paddingLeft: "18px", marginTop: "10px" }}>
              {item.content
                ?.split(",")
                .map((point, i) => (
                  <li
                    key={i}
                    style={{
                      marginBottom: "6px",
                      color: "#555",
                      marginLeft: "70px",
                      lineHeight: "1.5",
                    }}
                  >
                    {point.trim()}
                  </li>
                ))}
            </ul>

            <h5 style={{ paddingLeft: "70px", fontFamily: "unset", fontSize: "20px", fontWeight: "bold", marginTop: "30px" }}>
              Why shop from blinkit?
            </h5>

            <p style={{ paddingLeft: "70px", fontFamily: "unset", fontSize: "14px", marginTop: "10px" }}>
              <strong>Superfast Delivery:</strong> Get your order delivered at the earliest from dark stores near you.
            </p>

            <p style={{ paddingLeft: "70px", fontFamily: "unset", fontSize: "14px", marginTop: "8px" }}>
              <strong>Best Prices & Offers:</strong> Best price destination with offers directly from manufacturers.
            </p>

            <p style={{ paddingLeft: "70px", fontFamily: "unset", fontSize: "14px", marginTop: "8px" }}>
              <strong>Wide Assortment:</strong> Choose from 5000+ products across food, personal care, household & other categories
            </p>

          </div>
        </div>
      </div>
      <div style={{ width: "97.9%", height: "100%", boxShadow: "0 4px 10px rgba(0,0,0,0.2)", marginLeft: "15px", marginTop: "20px", position:"relative" }}>

  <div style={{ fontSize: "28px", fontWeight: 700, padding: "19px", color: "#0f0f0f" }}>
    Similar Products
  </div>

  {/* LEFT BUTTON */}
  <button
    onClick={() => document.getElementById("simScroll").scrollBy({ left: -300, behavior: "smooth" })}
    style={{
      position: "absolute",
      left: "5px",
      top: "55%",
      transform: "translateY(-50%)",
      background: "#fff",
      borderRadius: "50%",
      border: "1px solid #ccc",
      width: "40px",
      height: "40px",
      cursor: "pointer",
      boxShadow:"0 2px 8px rgba(0,0,0,0.2)"
    }}
  >◀</button>

  {/* RIGHT BUTTON */}
  <button
    onClick={() => document.getElementById("simScroll").scrollBy({ left: 300, behavior: "smooth" })}
    style={{
      position: "absolute",
      right: "5px",
      top: "55%",
      transform: "translateY(-50%)",
      background: "#fff",
      borderRadius: "50%",
      border: "1px solid #ccc",
      width: "40px",
      height: "40px",
      cursor: "pointer",
      boxShadow:"0 2px 8px rgba(0,0,0,0.2)"
    }}
  >▶</button>

  <div
    id="simScroll"
    style={{
      display: "flex",
      overflowX: "auto",
      gap: "30px",
      padding: "10px",
      scrollBehavior: "smooth"
    }}
  >
    {similer.map((item, index) => (
      <div
        key={`${item.brand}-${item.productID}-${index}`}
        style={{
          width: "150px",
          textAlign: "center",
          flexShrink: 0,
          cursor: "pointer",
        }}
      >
        <img
          onClick={() =>
            navigator("/imginfo", { state: { item: item, Rdata: Rdata } })
          }
          src={`http://localhost:4000/imges/${item.imgfile}`}
          alt={item.productname}
          style={{
            height: "150px",
            width: "120px",
            objectFit: "contain",
          }}
        />
        <div
  style={{
    marginTop: "10px",
    fontWeight: 600,
    width: "140px",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  }}
>
  {item.productname}
</div>
         <div style={{
          marginTop: "5px",
          fontWeight: "bold",
          color: "#16a34a"
        }}>
          ₹{item.price}
        </div>
      </div>
    ))}
  </div>


</div>
<div style={{
  width: "97.9%",
  height: "100%",
  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  marginLeft: "15px",
  marginTop: "20px",
  borderRadius: "10px",
  background: "#fff",
  position: "relative"
}}>

  <div style={{
    fontSize: "26px",
    fontWeight: 700,
    padding: "18px",
    color: "#0f172a",
    borderBottom: "1px solid #eee"
  }}>
    People Also Bought
  </div>

  <div
    id="disScroll"
    style={{
      display: "flex",
      overflowX: "auto",
      gap: "25px",
      padding: "20px",
      scrollBehavior: "smooth"
    }}
  >
    {dis.map((item, index) => (
      <div
        key={`${item.brand}-${item.productID}-${index}`}
        style={{
          width: "170px",
          background: "#f9fafb",
          borderRadius: "12px",
          padding: "10px",
          textAlign: "center",
          flexShrink: 0,
          cursor: "pointer",
          transition: "0.3s",
          boxShadow: "0 3px 10px rgba(0,0,0,0.08)"
        }}
        onMouseEnter={e => e.currentTarget.style.transform="translateY(-6px)"}
        onMouseLeave={e => e.currentTarget.style.transform="translateY(0px)"}
      >
        <img
          onClick={() =>
            navigator("/imginfo", { state: { item: item, Rdata: Rdata } })
          }
          src={`http://localhost:4000/imges/${item.imgfile}`}
          alt={item.productname}
          style={{
            height: "150px",
            width: "130px",
            objectFit: "contain",
          }}
        />

        <div style={{
          marginTop: "10px",
          fontWeight: 600,
          fontSize: "14px",
          color: "#1e293b",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis"
        }}>
          {item.productname}
        </div>

        <div style={{
          marginTop: "5px",
          fontWeight: "bold",
          color: "#16a34a"
        }}>
          ₹{item.price}
        </div>
      </div>
    ))}
  </div>

</div>
    </div>
  );
}

export default Imginfo;
