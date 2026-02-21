import { Filter } from 'lucide-react';
import React, { useState } from 'react'
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Laptop() {

  let [lap, setlap] = useState([])
  let [Ads, setAds] = useState([])

  let navigate = useNavigate();

  let laptopes = async () => {
    let res = await fetch("http://localhost:4000/laptop", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    let result = await res.json();
    if (res.status == 200) {
      setlap(result)
    }
  }
  let Adslaptopes = async () => {
    let res = await fetch("http://localhost:4000/lapAds", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    let result = await res.json();
    if (res.status == 201) {
      setAds(result)
    }
  }

  useEffect(() => {
    laptopes();
    Adslaptopes()
  }, [])
  const ads = Ads.filter(d => d.category === 'Adslap');

  let gaming = lap.filter(d => d.productname?.toLowerCase().includes("gaming"))
  let i5 = lap.filter(d => d.productname?.toLowerCase().includes("i5"))
  let i3 = lap.filter(d => d.productname?.toLowerCase().includes("i3"))
    console.log("hgfdfghj",gaming)
  return (
    <div>
      <div
        style={{
          height: "300px",
          width: "100%",
          background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "40px",
          overflow: "hidden",
        }}
      >
        {/* LEFT IMAGE */}
        <div
          style={{
            flex: 1,
            animation: "leftSlide 1.2s ease",
          }}
        >
          <img

            src="pppp-removebg-preview.png" // replace
            alt="Laptop"
            style={{
              width: "100%",
              maxWidth: "340px",
              animation: "float 3s ease-in-out infinite",
            }}
          />
        </div>

        {/* RIGHT TEXT */}
        <div
          style={{
            flex: 1,
            color: "#fff",
            animation: "rightSlide 1.2s ease",
          }}
        >
          <div
            style={{
              color: "#00e0ff",
              fontWeight: "600",
              letterSpacing: "1px",
              marginBottom: "8px",
            }}
          >
            NEW LAUNCH'S
          </div>
          <h1 style={{ fontSize: "36px", margin: "10px 0" }}>
            Next-Gen Laptop's
          </h1>
          <p
            style={{
              color: "#d1e8ff",
              fontSize: "16px",
              marginBottom: "20px",
            }}
          >
            Ultra performance • Sleek design • Built for speed
          </p>

         <button
  onClick={() =>
    navigate("/Alllap", {
      state: {
        list: ads,
        brand: "New Launches",
      },
    })
  }
  style={{
    padding: "7px 20px",
    fontSize: "15px",
    fontWeight: "700",
    letterSpacing: "0.5px",
    color: "#000",
    background: "linear-gradient(135deg, #00e0ff, #0077ff)",
    border: "none",
    borderRadius: "30px",
    cursor: "pointer",
    boxShadow: "0 8px 25px rgba(0, 224, 255, 0.35)",
    transition: "all 0.3s ease",
  }}
  onMouseEnter={(e) => {
    e.target.style.transform = "translateY(-3px) scale(1.03)";
    e.target.style.boxShadow =
      "0 12px 35px rgba(0, 224, 255, 0.55)";
  }}
  onMouseLeave={(e) => {
    e.target.style.transform = "translateY(0) scale(1)";
    e.target.style.boxShadow =
      "0 8px 25px rgba(0, 224, 255, 0.35)";
  }}
>
 Explore Now
</button>

        </div>

        {/* INLINE ANIMATIONS */}
        <style>
          {`
      @keyframes leftSlide {
        from { transform: translateX(-80px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }

      @keyframes rightSlide {
        from { transform: translateX(80px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }

      @keyframes float {
        0% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
        100% { transform: translateY(0); }
      }
    `}
        </style>
      </div>

      <h2 style={{ textAlign: 'center', paddingBottom: "10px", fontSize: "36px", marginTop: '20px' }}>Shop By Brand</h2>
      <div
        style={{
          display: "flex",
          width: "98.9%",
          height: "180px",
          marginLeft: "6px",
          gap: "60px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        }}
      >
        {/* ACER */}
        <div>
          <img
            onClick={() => {
              const list = lap.filter(d => d.brand === "acer");
              navigate("/Alllap", {
                state: { list, brand: "acer" },
              });
            }}
            style={{ width: "100px", height: "80px", margin: "20px" }}
            src="ACER.jpg"
          />
          <h6 style={{ textAlign: "center" }}>ACER</h6>
        </div>

        {/* ASUS */}
        <div>
          <img
            onClick={() => {
              const list = lap.filter(  d => d.brand?.toUpperCase() === "ASUS");
              navigate("/Alllap", {
                state: { list, brand: "ASUS" },
              });
            }}
            style={{ width: "110px", height: "80px", margin: "20px" }}
            src="ssss.jpg"
          />
          <h6 style={{ textAlign: "center" }}>ASUS</h6>
        </div>

        {/* DELL */}
        <div>
          <img
            onClick={() => {
              const list = lap.filter(d => d.brand?.toUpperCase() === "DELL");
              navigate("/Alllap", {
                state: { list, brand: "DELL" },
              });
            }}
            style={{ width: "100px", height: "80px", margin: "20px" }}
            src="dell.jpg"
          />
          <h6 style={{ textAlign: "center" }}>DELL</h6>
        </div>

        {/* SAMSUNG */}
        <div>
          <img
            onClick={() => {
              const list = lap.filter(d => d.brand?.toUpperCase() === "SAMSUNG");
              navigate("/Alllap", {
                state: { list, brand: "SAMSUNG" },
              });
            }}
            style={{ width: "160px", height: "80px", margin: "20px" }}
            src="samsung.jpg"
          />
          <h6 style={{ textAlign: "center" }}>SAMSUNG</h6>
        </div>

         <div>
          <img
            onClick={() => {
              const list = lap.filter(  d => d.brand?.toUpperCase() === "HP");
              navigate("/Alllap", {
                state: { list, brand: "HP" },
              });
            }}
            style={{ width: "110px", height: "80px", margin: "20px" }}
            src="hp.jpg"
          />
          <h6 style={{ textAlign: "center" }}>HP</h6>
        </div>

        {/* LENOVO */}
        <div>
          <img
            onClick={() => {
              const list = lap.filter(d => d.brand?.toUpperCase() === "LENOVO");
              navigate("/Alllap", {
                state: { list, brand: "LENOVO" },
              });
            }}
            style={{ width: "110px", height: "80px", margin: "20px" }}
            src="xx.jpg"
          />
          <h6 style={{ textAlign: "center" }}>LENOVO</h6>
        </div>

      </div>

      <div
        style={{
          width: "99%",
          margin: "10px auto",
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
          padding: "10px",
        }}
      >
        {/* HEADER */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ fontSize: "18px", fontWeight: 700 }}>
            <h5 style={{ marginLeft: '10px' }}>Gaming</h5>
          </div>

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
          {gaming.map((item, index) => (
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
                    state: { item, Rdata: lap }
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
            <h5 style={{ marginLeft: '10px' }}>Core i3</h5>
          </div>

        </div>

     
        <div
          style={{
            height: "260px",
            display: "flex",
            overflowX: "auto",
            gap: "30px",
            padding: "10px",
          }}
        >
          {i3.map((item, index) => (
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
                    state: { item, Rdata: lap },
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
            <h5 style={{ marginLeft: '10px' }}>Core i5</h5>
          </div>

        </div>
        <div
          style={{
            height: "260px",
            display: "flex",
            overflowX: "auto",
            gap: "30px",
            padding: "10px",
          }}
        >
          {i5.map((item, index) => (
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
                    state: { item, Rdata: lap },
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

    </div>


  )
}

export default Laptop
