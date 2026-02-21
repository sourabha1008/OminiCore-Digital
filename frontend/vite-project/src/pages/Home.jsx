import { Weight } from "lucide-react";
import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [watches, setWatches] = useState([]);
  const [tv, setTv] = useState([]);
  const [airbudes, setAirbudes] = useState([]);
    const [Mobole, setMobile] = useState([]);
      const [laptop, setlaptop] = useState([]);
  const [current, setCurrent] = useState(0);
  let navigate = useNavigate();

  const discount = async () => {
    try {
      const res1 = await fetch("http://localhost:4000/Watches");
      if (res1.ok) setWatches(await res1.json());

      const res2 = await fetch("http://localhost:4000/tv");
      if (res2.ok) setTv(await res2.json());

      const res3 = await fetch("http://localhost:4000/Airbudes");
      if (res3.ok) setAirbudes(await res3.json());

      const res4 = await fetch("http://localhost:4000/Mobile");
      if (res4.ok) {
       let A=await res4.json();
        setMobile(A.filter(a=>a.discount>=20))


      const res5 = await fetch("http://localhost:4000/laptop");
      if (res5.ok)    {
        const A2=await res5.json();
      setlaptop(A2.filter(a=>a.discount>=20))}}
    } catch (err) {
      console.error("API error:", err);
    }
  };

  const slides = [
    {
      image: "gg.webp",
      title: " Laptop Mega Sale",
      text: "Up to 20% OFF on Laptops",
      data:Mobole,
      path:'/Ads'
    },
    {
      image: "iii.jpg",
      title: "mobile Clearance",
      text: "Up to 30% OFF on mobile",
      data:laptop,
      path:'/Ads'
    },
  ];

  useEffect(() => {
    discount();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const Container = ({ data }) => {
    const scrollRef = useRef(null);
    const filtered = data.filter((item) => item.discount >= 30);

    const scrollLeft = () => {
      scrollRef.current.scrollBy({
        left: -300,
        behavior: "smooth",
      });
    };
    const scrollRight = () => {
      scrollRef.current.scrollBy({
        left: 300,
        behavior: "smooth",
      });
    };

    return (
      <div style={{ position: "relative", marginTop: "10px" ,background:' #d7d1de'}}>
        <button
          onClick={scrollLeft}
          style={{
            position: "absolute",
            top: "30%",
            left: "0",
            zIndex: 2,
            background: "#fff",
            border: "1px solid #d0c9c9",
            padding: "8px 10px",
            marginRight:'20px',
            cursor: "pointer",
            borderRadius: "50%",
          }}
        >
          ❮
        </button>

        <div
          ref={scrollRef}
          style={{
            display: "flex",
            gap: "18px",
            overflow: "hidden",
            padding: "10px 40px",
            scrollBehavior: "smooth",
          }}
        >
          {filtered.map((item) => (
            <div
              key={item.productID}
              style={{
                minWidth: "200px",
                background: "#fff",
                borderRadius: "10px",
                padding: "14px",
                height: "320px",
                textAlign: "center",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                cursor: "pointer",
                transition: "0.3s",
              }}
            >
              <div
                style={{
                  background: "#0ec357",
                  color: "#fff",
                  fontSize: "12px",
                  padding: "4px 10px",
                  borderRadius: "20px",
                  display: "inline-block",
                  marginBottom: "10px",
                }}
              >
                {item.discount}% OFF
              </div>

              <img
              onClick={()=>navigate('/imginfo',{state:{item,Rdata:filtered}})}
                src={`http://localhost:4000/imges/${item.imgfile}`}
                alt={item.productname}
                style={{
                  width: "120px",
                  height: "120px",
                  objectFit: "contain",
                }}
              />

              <h4 style={{ margin: "5px 0" }}>{item.brand}</h4>
              <p style={{ fontSize: "14px", color: "#555" }}>
                {item.productname}
              </p>
             
            </div>
          ))}
        </div>
        <button
          onClick={scrollRight}
          style={{
            position: "absolute",
            top: "30%",
            right: "0",
            zIndex: 2,
            background: "#fff",
            border: "1px solid #ddd",
            padding: "8px 10px",
            cursor: "pointer",
            borderRadius: "50%",
          }}
        >
          ❯
        </button>
      </div>
    );
  };

  return (
    <>
  <div
  style={{
    width: "100%",
    height: "450px",
    position: "relative",
    overflow: "hidden",
  }}
>
  {slides.map((slide, index) => (
    <div
      key={index}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        opacity: current === index ? 1 : 0,
        transition: "opacity 0.8s ease-in-out",
      }}
    >
      <img
        onClick={() => navigate(slide.path, { state: slide.data })}
        src={slide.image}
        alt="Advertisement"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: "30px",
          left: "40px",
          color: "white",
          background: "rgba(0,0,0,0.6)",
          padding: "15px 25px",
          borderRadius: "8px",
        }}
      >
        <h2>{slide.title}</h2>
        <p>{slide.text}</p>
      </div>
    </div>
  ))}

  {/* Previous Button */}
  <button
    onClick={prevSlide}
    style={{
      position: "absolute",
      top: "50%",
      left: "15px",
      transform: "translateY(-50%)",
      background: "rgba(0,0,0,0.5)",
      color: "white",
      border: "none",
      padding: "12px 16px",
      fontSize: "22px",
      cursor: "pointer",
      borderRadius: "50%",
    }}
  >
    ❮
  </button>

  {/* Next Button */}
  <button
    onClick={nextSlide}
    style={{
      position: "absolute",
      top: "50%",
      right: "15px",
      transform: "translateY(-50%)",
      background: "rgba(0,0,0,0.5)",
      color: "white",
      border: "none",
      padding: "12px 16px",
      fontSize: "22px",
      cursor: "pointer",
      borderRadius: "50%",
    }}
  >
    ❯
  </button>
</div>


      <div style={{ padding: "20px", background: "#f4f6fb", minHeight: "100vh" }}>
        {/* WATCHES */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            margin: "20px 0 10px",
          }}
        >
          <h5>Watches Deals</h5>
          <span
            style={{ color: "#252a30", cursor: "pointer", fontWeight: 600 }}
            onClick={() => navigate("/Watches")}
          >
            View All →
          </span>
        </div>
        <Container data={watches} />

        {/* TV */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            margin: "20px 0 10px",
          }}
        >
          <h5>TV Deals</h5>
          <span
            style={{ color: "#010101", cursor: "pointer", fontWeight: 600 }}
            onClick={() => navigate("/tv")}
          >
            View All →
          </span>
        </div>
        <Container data={tv} />

        {/* AIRBUDES */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            margin: "20px 0 10px",
          }}
        >
          <h5 >Airbudes Deals</h5>
          <span
            style={{ color: "#0e1114", cursor: "pointer", fontWeight: 600 }}
            onClick={() =>
              navigate("/Airbudes",)
            }
          >
            View All →
          </span>
        </div>
        <Container data={airbudes} />
      </div>
    </>
  );
}

export default Home;
