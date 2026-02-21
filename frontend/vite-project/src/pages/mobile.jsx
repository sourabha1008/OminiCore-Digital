import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Mobile() {
  const [pdata, setData] = useState([]);
  const [Adsdata, AdssetData] = useState([]);
  const [newlunch,setnewlunch]=useState([])
  const navigate = useNavigate();

  useEffect(() => {
    mobiles();
    MobileAds();
  }, []);

  const mobiles = async () => {
    const response = await fetch("http://localhost:4000/Mobile");
    const result = await response.json();
    if (response.status === 200) {
      setData(result);
    }
  };

  const MobileAds = async () => {
    const response = await fetch("http://localhost:4000/MobileAds");
    const result = await response.json();
    if (response.status === 200) {
      AdssetData(result);
    }
  const response2 = await fetch("http://localhost:4000/newlunches");
const result2 = await response2.json();
if (response2.status === 200) {
  setnewlunch(result2); // now it will actually update state
}

  };


  const Ads = () => {
    return (
      <>
        {Adsdata.map((a, index) => (
        <div
  key={index}
  style={{
    position: "relative",
    width: "99%",
    height: "400px",
    margin: "10px auto",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    overflow: "hidden",
    borderRadius: "8px", 
  }}
>
  {/* Title Overlay */}
  <div
    style={{
      position: "absolute",
      top: "20px",
      left: "50%",
      transform: "translateX(-50%)",
      background: "linear-gradient(90deg,#0f2027,#203a43,#2c5364)",
      color: "#fff",
      padding: "10px 22px",
      fontSize: "22px",
      fontWeight: "700",
      zIndex: 2,
      borderRadius: "6px",
    }}
  >
    Upcoming Launches
  </div>

  {/* Background Image */}
  <img
  onClick={() =>
              navigate("/lanches", {
                state:{newlunch},
              })
            }
    src="/adss.png"
    alt="ads"
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      objectPosition: "center", // ensures center focus
      zIndex: 1,
    }}
  />
</div>

        ))}
      </>
    );
  };

  const Container = ({ title, brand }) => {
    const items = pdata.filter(m => m.brand === brand);

    if (!items.length) return null;

    return (
      <div
        style={{
          width: "99%",
          margin: "10px auto",
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
          padding: "10px",
        }}
      >
      
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ fontSize: "18px", fontWeight: 700 }}>
            {title}
          </div>

          <button
            style={{
              background: "green",
              color: "#e6e6e6",
              border: "none",
              borderRadius: "20px",
              padding: "8px 16px",
              cursor: "pointer",
            }}
            onClick={() =>
              navigate("/Allmobileinfo", {
                state: { brand },
              })
            }
          >
            See more
          </button>
        </div>

        {/* LIST */}
        <div
          style={{
            height: "260px",
            display: "flex",
            overflowX: "auto",
            gap: "30px",
            padding: "10px",
          }}
        >
          {items.map((item, index) => (
            <div
              key={`${item.productID}-${index}`}
              style={{
                width: "150px",
                textAlign: "center",
                flexShrink: 0,
                cursor: "pointer",
              }}
            >
              <img
                onClick={() =>
                  navigate("/imginfo", {
                    state: { item, Rdata: pdata },
                  })
                }
                src={`http://localhost:4000/imges/${item.imgfile}`}
                alt={item.productname}
                style={{
                  height: "150px",
                  width: "120px",
                  objectFit: "contain",
                }}
              />

              <div style={{ marginTop: "10px", fontWeight: 600 }}>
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
    );
  };

  return (
    <>
      <Ads />

      <Container title="Apple Smart Phones" brand="iphone" />
      <Container title="Samsung Phones" brand="sumsung" />
      <Container title="Moto Phones" brand="MOTO" />
      <Container title="Oppo Phones" brand="oppo" />
    </>
  );
}

export default Mobile;
