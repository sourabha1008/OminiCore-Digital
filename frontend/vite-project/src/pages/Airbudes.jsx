  import React, { useEffect, useState } from "react";
  import { useLocation, useNavigate } from "react-router-dom";

  function Airbudes() {
    const [lap, setlap] = useState([]);
    const [type, settype] = useState("");
    const [brand, setbrand] = useState("");
        const [dis, setdis] = useState("");
    const navigate = useNavigate();
  const { state } = useLocation();

const passedData = state?.airbudes;

const A = Array.isArray(passedData) && passedData.length > 0
  ? passedData
  : lap;

useEffect(() => {
  if (!passedData) {
    laptopes();
  }
}, []);

    const laptopes = async () => {
      const res = await fetch("http://localhost:4000/Airbudes");
      const result = await res.json();
      if (res.status === 201) {
        setlap(result);
      }
    };




    const Data = ({ type,brand,dis }) => {
const data = A.filter((d) => {

  // Special Case:
  if (type === "Neckband" && brand === "apple") {
    return d.productname.includes("Neckband");
  }
    if (type === "Headphones" && brand === "apple") {
    return d.productname.includes("Headphones");
  }
    if (type === "Headphones" && brand === "onepluse") {
    return d.productname.includes("Headphones");
  }
     return (
    (!type || d.productname.includes(type)) &&
    (!brand || d.brand.toLowerCase() === brand.toLowerCase()) &&
    (!dis ||Number(d.discount)>= Number(dis))
  );
});
      
      return (
        <>
          <div
    style={{
      width: "80%",
      marginLeft: "50px",
      padding: "15px",
      height: "100vh",
      overflowY: "auto",
      scrollbarWidth: "thin",          // Firefox
      scrollbarColor: "#6c72d9 transparent",
    }}
  >
  <style>
  {`
    /* Slim scrollbar - Chrome / Edge / Safari */
    ::-webkit-scrollbar {
      width: 4px;
    }

    ::-webkit-scrollbar-track {
      background: transparent;
    }

    ::-webkit-scrollbar-thumb {
      background: #babac4;
      border-radius: 10px;
    }

    ::-webkit-scrollbar-thumb:hover {
      background: #000000;
    }
  `}
  </style>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "30px",
                justifyContent: "flex-start",
              }}
            >
              {data.map((item, index) => (
                <div
                  key={`${item.productID}-${index}`}
                  style={{
                    width: "260px",
                    background: "#fff",
                    borderRadius: "14px",
                    boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
                    padding: "16px",
                    textAlign: "center",
                    cursor: "pointer",
                    transition: "transform 0.3s",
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
                      height: "180px",
                      width: "100%",
                      objectFit: "contain",
                      marginBottom: "12px",
                    }}
                  />

                  <div
                    style={{
                      fontSize: "14px",
                      color: "#666",
                      fontWeight: "700",
                      textTransform: "uppercase",
                      marginBottom: "6px",
                    }}
                  >
                    {item.brand}
                  </div>

                  <div
                    style={{
                      fontSize: "16px",
                      fontWeight: "600",
                      minHeight: "44px",
                      marginBottom: "8px",
                    }}
                  >
                    {item.productname}
                  </div>

                  <div
                    style={{
                      fontSize: "18px",
                      fontWeight: "800",
                      color: "#11dc62",
                    }}
                  >
                    ₹{item.price}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      );
    };
    return (
      <div>
        <div>
          <img style={{ width: "100%", height: "300px" }} src="airbudes.webp" />
        </div>
  <div
    style={{
      display: "flex",
      height: "100vh",
      overflow: "hidden",
      background: "linear-gradient(135deg, #f4f6fb, #eceffd)",
    }}
  >
    <div
      style={{
        width: "20%",
        height: "100vh",
        boxShadow: "0 12px 32px rgba(0,0,0,0.1)",
        borderRadius: "16px",
        marginTop: "12px",
        marginLeft: "12px",
        padding: "20px",
        background: "linear-gradient(180deg, #ffffff, #fafbff)",
        overflowY: "auto",
      }}
    >
      <h5
        style={{
          textAlign: "center",
          marginBottom: "22px",
          fontWeight: "700",
          letterSpacing: "0.6px",
          color: "#2d2f55",
        }}
      >
        Shop By Category
      </h5>

      <h8
        style={{
          marginLeft: "24px",
          color: "#5b61d6",
          fontSize: "12px",
          fontWeight: "700",
          textTransform: "uppercase",
          letterSpacing: "1px",
        }}
      >
        History
      </h8>

      <br />

      <div
        style={{
          width: "220px",
          minHeight: "90px",
          marginLeft: "24px",
          marginTop: "12px",
          background: "linear-gradient(135deg, #eef1ff, #f8f9ff)",
          borderRadius: "16px",
          padding: "14px",
          boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.04)",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "8px",
            alignItems: "center",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {type ? (
            <h5
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                background: "linear-gradient(135deg, #6c72d9, #8b8ff0)",
                color: "#fff",
                padding: "7px 14px",
                borderRadius: "22px",
                fontSize: "13px",
                fontWeight: "500",
                marginTop: "10px",
                boxShadow: "0 6px 14px rgba(108,114,217,0.35)",
              }}
            >
              {type}
              <button
                onClick={() => settype("")}
                style={{
                  background: "rgba(255,255,255,0.3)",
                  border: "none",
                  color: "#fff",
                  borderRadius: "50%",
                  width: "18px",
                  height: "18px",
                  cursor: "pointer",
                  fontSize: "11px",
                  lineHeight: "18px",
                }}
              >
                ✕
              </button>
            </h5>
          ) : (
            "Empty !"
          )}

          {brand ? (
            <h5
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                background: "linear-gradient(135deg, #5fa8ff, #6f8cff)",
                color: "#fff",
                padding: "7px 14px",
                borderRadius: "22px",
                fontSize: "13px",
                fontWeight: "500",
                marginTop: "10px",
                boxShadow: "0 6px 14px rgba(95,168,255,0.35)",
              }}
            >
              {brand}
              <button
                onClick={() => setbrand("")}
                style={{
                  background: "rgba(255,255,255,0.3)",
                  border: "none",
                  color: "#fff",
                  borderRadius: "50%",
                  width: "18px",
                  height: "18px",
                  cursor: "pointer",
                  fontSize: "11px",
                  lineHeight: "18px",
                }}
              >
                ✕
              </button>
            </h5>
          ) : null}
        </div>
      </div>

      <div style={{ marginBottom: "28px" }}>
        <h5
          style={{
            textAlign: "center",
            fontWeight: "600",
            marginBottom: "14px",
            marginTop: "16px",
            color: "#333",
          }}
        >
          Audio Devices
        </h5>

        <div
          onClick={() => settype("Earbuds")}
          style={{
            padding: "12px",
            textAlign: "center",
            borderRadius: "14px",
            background: "linear-gradient(135deg, #f5f6fb, #eef1ff)",
            fontSize: "14px",
            fontWeight: "500",
            cursor: "pointer",
            marginBottom: "10px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
            transition: "0.25s",
          }}
        >
          AirBuds
        </div>

        <div
          onClick={() => settype("Headphones")}
          style={{
            padding: "12px",
            textAlign: "center",
            borderRadius: "14px",
            background: "linear-gradient(135deg, #f5f6fb, #eef1ff)",
            fontSize: "14px",
            fontWeight: "500",
            cursor: "pointer",
            marginBottom: "10px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
            transition: "0.25s",
          }}
        >
          Headphones
        </div>
        <div
          onClick={() => settype("Neckband")}
          style={{
            padding: "12px",
            textAlign: "center",
            borderRadius: "14px",
            background: "linear-gradient(135deg, #f5f6fb, #eef1ff)",
            fontSize: "14px",
            fontWeight: "500",
            cursor: "pointer",
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
            transition: "0.25s",
          }}
        >
          Neckbands
        </div>
      </div>

      <div style={{ paddingTop: "8px" }}>
        <h5
          style={{
            textAlign: "center",
            fontWeight: "600",
            marginBottom: "16px",
            color: "#333",
          }}
        >
          Shop By Brand
        </h5>

        <div
          style={{
            marginBottom: "10px",
            padding: "10px 14px",
            borderRadius: "14px",
            background: "linear-gradient(135deg, #f5f6fb, #eef1ff)",
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
          }}
        >
          <input
            type="radio"
            name="brand"
            onChange={() => setbrand("apple")}
            style={{ cursor: "pointer" }}
          />
          <span style={{ marginLeft: "10px", fontWeight: "500" }}>
            Apple
          </span>
        </div>

        <div
          style={{
            marginBottom: "10px",
            padding: "10px 14px",
            borderRadius: "14px",
            background: "linear-gradient(135deg, #f5f6fb, #eef1ff)",
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
          }}
        >
          <input
            type="radio"
            name="brand"
            onChange={() => setbrand("sony")}
            style={{ cursor: "pointer" }}
          />
          <span style={{ marginLeft: "10px", fontWeight: "500" }}>
            Sony
          </span>
        </div>

        <div
          style={{
            marginBottom: "10px",
            padding: "10px 14px",
            borderRadius: "14px",
            background: "linear-gradient(135deg, #f5f6fb, #eef1ff)",
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
          }}
        >
          <input
            type="radio"
            name="brand"
            onChange={() => setbrand("onepluse")}
            style={{ cursor: "pointer" }}
          />
          <span style={{ marginLeft: "10px", fontWeight: "500" }}>
            OnePlus
          </span>
        </div>

        <div
          style={{
            marginBottom: "10px",
            padding: "10px 14px",
            borderRadius: "14px",
            background: "linear-gradient(135deg, #f5f6fb, #eef1ff)",
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
          }}
        >
          <input
            type="radio"
            name="brand"
            onChange={() => setbrand("JBL")}
            style={{ cursor: "pointer" }}
          />
          <span style={{ marginLeft: "10px", fontWeight: "500" }}>
            JBL
          </span>
        </div>

        <h5 style={{ textAlign: "center", marginTop: "18px" }}>
          Discount Price
        </h5>
  <div
          style={{
            marginBottom: "10px",
            padding: "10px 14px",
            borderRadius: "14px",
            background: "linear-gradient(135deg, #f5f6fb, #eef1ff)",
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
          }}
        >
          <input
            type="radio"
            name="discount"
            onChange={() => setdis("10")}
            style={{ cursor: "pointer" }}
          />
          <span style={{ marginLeft: "10px", fontWeight: "500" }}>
            above 10%
          </span>
        </div>
        <div
          style={{
            marginBottom: "10px",
            padding: "10px 14px",
            borderRadius: "14px",
            background: "linear-gradient(135deg, #f5f6fb, #eef1ff)",
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
          }}
        >
          <input
            type="radio"
            name="discount"
            onChange={() => setdis("20")}
            style={{ cursor: "pointer" }}
          />
          <span style={{ marginLeft: "10px", fontWeight: "500" }}>
            above 20%
          </span>
        </div>

        <div
          style={{
            marginBottom: "10px",
            padding: "10px 14px",
            borderRadius: "14px",
            background: "linear-gradient(135deg, #f5f6fb, #eef1ff)",
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
          }}
        >
          <input
            type="radio"
            name="discount"
            onChange={() => setdis("30")}
            style={{ cursor: "pointer" }}
          />
          <span style={{ marginLeft: "10px", fontWeight: "500" }}>
            above 30%
          </span>
        </div>
      </div>
    </div>

    <Data type={type} brand={brand} dis={dis} />
  </div>


      </div>
    );
  }

  export default Airbudes;
