import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Watches() {
    const [lap, setlap] = useState([]);
    const [type, settype] = useState("");
    const [brand, setbrand] = useState("");
    const [dis, setdis] = useState("");
    const [A, setA] = useState(false);
    const navigate = useNavigate();

    const laptopes = async () => {
        const res = await fetch("http://localhost:4000/Watches");
        const result = await res.json();
        if (res.status === 201) {
            setlap(result);
        }
    };

    useEffect(() => {
        laptopes();
    }, []);

    const Data = ({ type, brand, dis }) => {
        let data = lap.filter(d =>
            (!type || d.productname.includes(type)) &&
            (!brand || d.brand.includes(brand)) && (!dis || Number(d.discount)>= Number(dis))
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
                        scrollbarWidth: "thin",         
                        scrollbarColor: "#000000 transparent",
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
    background:  #babac4;
    border-radius: 10px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #c7c7cb;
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
                                        color: "#1ae86c",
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
                <img style={{ width: "100%", height: "300px" }} src="sssss.jpg" />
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
                        boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                        borderRadius: '8px',
                        marginTop: '12px',
                        padding: "18px",
                        background: "#ffffff",
                        overflowY: "auto",
                    }}
                >
                    <h5
                        style={{
                            textAlign: "center",
                            marginBottom: "20px",
                            fontWeight: "700",
                            letterSpacing: "0.4px",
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
                                <>
                                    <h5
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "8px",
                                            background: "linear-gradient(135deg, #938fe1)",
                                            color: "#fff",
                                            padding: "6px 12px",
                                            borderRadius: "20px",
                                            fontSize: "14px",
                                            fontWeight: "500",
                                            marginTop: "10px",
                                            boxShadow: "0 4px 10px rgba(79,70,229,0.3)",
                                        }}
                                    >
                                        {type}
                                        <button
                                            onClick={() => settype("")}
                                            style={{
                                                background: "rgba(255,255,255,0.25)",
                                                border: "none",
                                                color: "#fff",
                                                borderRadius: "50%",
                                                width: "20px",
                                                height: "20px",
                                                cursor: "pointer",
                                                fontSize: "12px",
                                                lineHeight: "20px",
                                            }}
                                        >
                                            ✕
                                        </button>
                                    </h5>
                                </>
                            ) : "Empty !"}

                            {brand ? (
                                <>
                                    <h5
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "8px",
                                            background: "linear-gradient(135deg, #8986e9)",
                                            color: "#fff",
                                            padding: "6px 12px",
                                            borderRadius: "20px",
                                            fontSize: "14px",
                                            fontWeight: "500",
                                            marginTop: "10px",
                                            boxShadow: "0 4px 10px rgba(70, 134, 229, 0.3)",
                                        }}
                                    >
                                        {brand}
                                        <button
                                            onClick={() => setbrand("")}
                                            style={{
                                                background: "rgba(255,255,255,0.25)",
                                                border: "none",
                                                color: "#fff",
                                                borderRadius: "50%",
                                                width: "10px",

                                                height: "10px",
                                                cursor: "pointer",
                                                fontSize: "12px",
                                                lineHeight: "20px",
                                            }}
                                        >
                                            ✕
                                        </button>
                                    </h5>
                                </>
                            ) : null}
                        </div>
                    </div>
                    <div style={{ marginBottom: "28px" }}>
                        <h5
                            style={{
                                textAlign: "center",
                                fontWeight: "600",
                                marginBottom: "12px",
                                marginTop: "10px",
                                color: "#3b3b3b",
                            }}
                        >
                            Audio Devices
                        </h5>
                        <div
                            onClick={() => { settype('smartwatche'), setA(true) }}

                            style={{
                                padding: "11px",
                                textAlign: "center",
                                borderRadius: "10px",
                                background: "#f5f6fb",
                                fontSize: "14px",
                                marginBottom: "6px",

                                fontWeight: "500",
                                cursor: "pointer",
                                transition: "0.25s",
                            }}
                        >
                            smartwatches
                        </div>

                        <div
                            onClick={() => settype('sonata ')}
                            style={{
                                padding: "11px",
                                textAlign: "center",
                                borderRadius: "10px",
                                background: "#f5f6fb",
                                marginBottom: "6px",

                                fontSize: "14px",
                                fontWeight: "500",
                                cursor: "pointer",
                                transition: "0.25s",
                            }}
                        >
                            sonata
                        </div>

                        <div
                            onClick={() => settype('Fastrack')}
                            style={{
                                padding: "11px",
                                textAlign: "center",
                                borderRadius: "10px",
                                marginBottom: "6px",

                                background: "#f5f6fb",
                                fontSize: "14px",
                                fontWeight: "500",
                                cursor: "pointer",
                                transition: "0.25s",
                            }}
                        >
                            fastrack
                        </div>

                        <div
                            onClick={() => settype('Titan')}
                            style={{
                                padding: "11px",
                                textAlign: "center",
                                marginBottom: "6px",

                                borderRadius: "10px",
                                background: "#f5f6fb",
                                fontSize: "14px",
                                fontWeight: "500",
                                cursor: "pointer",
                                transition: "0.25s",
                            }}
                        >
                            titan
                        </div>
                        <div
                            onClick={() => settype('TIMEWEAR')}
                            style={{
                                padding: "11px",
                                textAlign: "center",
                                borderRadius: "10px",
                                background: "#f5f6fb",
                                fontSize: "14px",
                                fontWeight: "500",
                                marginBottom: "6px",

                                cursor: "pointer",
                                transition: "0.25s",
                            }}
                        >
                           Timewear 
                        </div>
                       
                    </div>
                    {
                        A ? (<>
                            <div style={{ paddingTop: "8px" }}>

                                <h5
                                    style={{
                                        textAlign: "center",
                                        fontWeight: "600",
                                        marginBottom: "15px",
                                        color: "#3b3b3b",
                                    }}
                                >
                                    Shop By Brand
                                </h5>

                                <div
                                    style={{
                                        marginBottom: "px",
                                        padding: "8px 12px",
                                        borderRadius: "10px",
                                        background: "#f5f6fb",
                                    }}
                                >
                                    <input
                                        type="radio"
                                        name="brand"
                                        onChange={() => setbrand("boAt")}
                                        style={{ cursor: "pointer" }}
                                    />
                                    <span style={{ marginLeft: "10px", fontWeight: "500" }}>boAt</span>
                                </div>


                                <div
                                    style={{
                                        marginBottom: "10px",
                                        padding: "8px 12px",
                                        borderRadius: "10px",
                                        background: "#f5f6fb",
                                    }}
                                >
                                    <input
                                        type="radio"
                                        name="brand"
                                        onChange={() => setbrand('Noise')}
                                        style={{ cursor: "pointer" }}
                                    />
                                    <span style={{ marginLeft: "10px", fontWeight: "500" }}>Noise</span>
                                </div>
                                <div>
                                <div> <div
                                    style={{
                                        marginBottom: "10px",
                                        padding: "8px 12px",
                                        borderRadius: "10px",
                                        background: "#f5f6fb",
                                    }}
                                >
                                    <input
                                        type="radio"
                                        name="brand"
                                        onChange={() => setbrand("MARVIK")}
                                        style={{ cursor: "pointer" }}
                                    />
                                    <span style={{ marginLeft: "10px", fontWeight: "500" }}>MARVIK</span>
                                </div></div></div>

                            </div>
                        </>) : null
                    }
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
                            onChange={() => setdis(30)}
                            style={{ cursor: "pointer" }}
                        />
                        <span style={{ marginLeft: "10px", fontWeight: "500" }}>
                            above 30%
                        </span>
                    </div>
                </div>

                <Data type={type} brand={brand} dis={dis} />

            </div>

        </div>
    );
}

export default Watches;
