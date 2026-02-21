import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Tv() {
  const [lap, setlap] = useState([]);
  const [type, settype] = useState("");

  const [dis, setdis] = useState("");
  const navigate = useNavigate();

  const laptopes = async () => {
    const res = await fetch("http://localhost:4000/tv");
    const result = await res.json();
    if (res.status === 201) {
      setlap(result);
    }
  };

  useEffect(() => {
    laptopes();
  }, []);
console.log("jjjjj",dis)
  const Data = ({ type, prize ,dis}) => {
    let data = lap.filter(d =>
      (!type || d.brand === type)&&(!dis || Number(d.discount) >= Number(dis))


    );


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
    background: #989899;
    border-radius: 10px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #4f46e5;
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
                    color: "#1ae85b",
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
        <img style={{ width: "100%", height: "300px" }} src="ttttt.jpg" />
      </div>
      <div
        style={{
          display: "flex",
          height: "100vh",
          overflow: "hidden",
          background: "#f4f6fb",
        }}
      >
        <div
          style={{
            width: "20%",
            height: "100vh",
            boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
            borderRadius: "5px",
            marginTop: "12px",
            padding: "20px",
            background: "linear-gradient(180deg,#ffffff,#f7f8ff)",
            overflowY: "auto",
          }}
        >
          <h5
            style={{
              textAlign: "center",
              marginBottom: "22px",
              fontWeight: "700",
              letterSpacing: "0.6px",
              fontSize: "16px",
              color: "#2c2c54",
            }}
          >
            Shop By Category
          </h5>

          <h8
            style={{
              marginLeft: "24px",
              color: "#6c72d9",
              fontSize: "13px",
              fontWeight: "600",
              textTransform: "uppercase",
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
              marginTop: "10px",
              background: "#f1f3ff",
              borderRadius: "12px",
              padding: "12px",
              boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.05)",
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
                    background: "linear-gradient(135deg,#6f6af8,#938fe1)",
                    color: "#fff",
                    padding: "6px 14px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: "600",
                    boxShadow: "0 6px 14px rgba(111,106,248,0.35)",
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
                <span style={{ fontSize: "13px", color: "#888" }}>
                  Empty !
                </span>
              )}
            </div>
          </div>

          <div style={{ marginTop: "26px" }}>
            <h5
              style={{
                textAlign: "center",
                fontWeight: "700",
                marginBottom: "14px",
                color: "#2f2f4f",
                fontSize: "15px",
              }}
            >
              Audio Devices
            </h5>

            <div
              onClick={() => settype("TCL")}
              style={{
                padding: "12px",
                marginBottom: "10px",
                textAlign: "center",
                borderRadius: "12px",
                background: "#ffffff",
                fontSize: "14px",
                fontWeight: "600",
                cursor: "pointer",
                color: "#3b3b5c",
                boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
              }}
            >
              TCL
            </div>
  <div
              onClick={() => settype("Haier ")}
              style={{
                padding: "12px",
                marginBottom: "10px",
                textAlign: "center",
                borderRadius: "12px",
                background: "#ffffff",
                fontSize: "14px",
                fontWeight: "600",
                cursor: "pointer",
                color: "#3b3b5c",
                boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
              }}
            >
              Haier
            </div>
            <div
              onClick={() => settype("SAMSUNG")}
              style={{
                padding: "12px",
                marginBottom: "10px",
                textAlign: "center",
                borderRadius: "12px",
                background: "#ffffff",
                fontSize: "14px",
                fontWeight: "600",
                cursor: "pointer",
                color: "#3b3b5c",
                boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
              }}
            >
              samsung
            </div>

            <div
              onClick={() => settype("XIAOMI")}
              style={{
                padding: "12px",
                marginBottom: "10px",
                textAlign: "center",
                borderRadius: "12px",
                background: "#ffffff",
                fontSize: "14px",
                fontWeight: "600",
                cursor: "pointer",
                color: "#3b3b5c",
                boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
              }}
            >
              xiaomi
            </div>

            <div
              onClick={() => settype("Philips")}
              style={{
                padding: "12px",
                marginBottom: "10px",
                textAlign: "center",
                borderRadius: "12px",
                background: "#ffffff",
                fontSize: "14px",
                fontWeight: "600",
                cursor: "pointer",
                color: "#3b3b5c",
                boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
              }}
            >
              philips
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
          onChange={() => setdis(10)}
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
          onChange={() => setdis(20)}
          style={{ cursor: "pointer" }}
        />
        <span style={{ marginLeft: "10px", fontWeight: "500" }}>
          above 30%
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
          onChange={() => setdis(50)}
          style={{ cursor: "pointer" }}
        />
        <span style={{ marginLeft: "10px", fontWeight: "500" }}>
          above 50%
        </span>
      </div>
          </div>
        </div>

        <Data type={type}  dis={dis}/>

      </div>


    </div>
  );
}

export default Tv;
