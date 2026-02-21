import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


const Cart = () => {
  const [cart, setCart] = useState([]);
  const [add, setadd] = useState({ fulldelivery: '', Building: '', pin: '' });
  const [pay, setpay] = useState({ itemprice: 0, discount: 0, total: 0 });
  let navigate=useNavigate();

 
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  useEffect(() => {
    let itemprice= cart.reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    );
    let discount = itemprice > 1000 ? 100 : 0;
    let total = itemprice - discount;
    setpay({ itemprice, discount, total })

  }, [cart]);
let token=localStorage.getItem('token')

  let quantityInc = (inid) => {
    let incer = cart.map((item) => item.productID === inid ? { ...item, qty: item.qty + 1 } : item)
    setCart(incer)
    localStorage.setItem("cart", JSON.stringify(incer))
  }
  let qutitydec = (inid) => {
    let decr = cart.map((item) => item.productID === inid ? { ...item, qty: item.qty - 1 } : item)

      .filter((item) => item.qty > 0)
    localStorage.setItem("cart", JSON.stringify(decr))
    setCart(decr)
  }
  let address = (data) => {
    let { name, value } = data.target
    setadd(pree => ({ ...pree, [name]: value }))
  }
  console.log('ss', add)
  console.log('payy', pay)
  console.log("cart", cart)
let orderData={
address:add,
payment:pay,
item:cart
}

 
let placeorder=async(e)=>{
  let token=localStorage.getItem('token')
let response1=await fetch("http://localhost:4000/placeorder",{
  method:"POST",
   headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`
    },
  body:JSON.stringify(orderData)

})
let result=await response1.json()
if(response1.status===500)
{
  alert(result.message)
}
if(response1.status===200)
{
  alert(result.message)
}

}
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        padding: "20px",
        background: "#f5f5f5",
        minHeight: "100vh",
        boxSizing: "border-box",
      }}  >
      <div
        style={{
          flex: 3,
          background: "#fff",
          padding: "20px",
          borderRadius: "8px",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>My Cart</h2>

        {cart.length === 0 && (
          <p style={{ color: "#777" }}>Your cart is empty</p>
        )}

        {cart.map((item, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              gap: "15px",
              borderBottom: "1px solid #ddd",
              paddingBottom: "15px",
              marginBottom: "15px",
            }}
          >
            <img
              src={`http://localhost:4000/imges/${item.imgfile}`}
              alt={item.productname}
              style={{
                width: "100px",
                height: "100px",
                objectFit: "cover",
                borderRadius: "6px",
              }}
            />
            <div>
              <h4 style={{ margin: "0 0 8px 0" }}>
                {item.productname}
              </h4>
              <p style={{ margin: "4px 0" }}>
                Price:₹{item.price}
              </p>
              <div style={{ display: 'flex' }}>
                <p1 style={{ fontWeight: 'bold', marginLeft: "80px", padding: "7px" }}>QTY :</p1>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "120px",
                    height: "40px",
                    background: "#f0f0f0",
                    borderRadius: "8px",
                    padding: "1 px",

                  }}
                >
                  <button
                    onClick={() => qutitydec(item.productID)}
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      border: "none",
                      background: "#ddd",
                      fontSize: "18px",
                      cursor: "pointer",
                    }}
                  >
                    −
                  </button>

                  <span
                    style={{
                      fontSize: "16px",
                      fontWeight: "600",
                      minWidth: "20px",
                      textAlign: "center",
                    }}
                  >
                    {item.qty}
                  </span>

                  <button
                    onClick={() => quantityInc(item.productID)}
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      border: "none",
                      background: "#000",
                      color: "#fff",
                      fontSize: "18px",
                      cursor: "pointer",
                    }}
                  >
                    +
                  </button>
                </div></div>
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          flex: 1,
          background: "#ffffffff",
          padding: "20px",
          borderRadius: "8px",
          height: "fit-content",
        }}
      >
        <h3 style={{ marginBottom: "10px" }}>Delivery Address</h3>
        <div>
          {/* Full Address */}
          <textarea

            placeholder="Enter full delivery address"
            onChange={address}
            name="fulldelivery"
            style={{
              width: "100%",
              height: "70px",
              padding: "8px",
              marginBottom: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
              resize: "none",
            }}
          />
          <input
            type="text"
            placeholder="Building name / Flat no"
            name="Building"
            onChange={address}
            style={{
              width: "100%",
              padding: "8px",
              marginBottom: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
          <input
            type="text"
            name="pin"
            placeholder="Pin Code"
            onChange={address}
            style={{
              width: "100%",
              padding: "8px",
              marginBottom: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
        </div>


        <h3 style={{ marginBottom: "10px" }}>Payment Method</h3>
        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "8px" }}>
            <input type="radio" name="payment" /> Cash on Delivery
          </label>
          <label style={{ display: "block" }}>
            <input type="radio" name="payment" /> UPI / Card
          </label>
        </div>

        <hr style={{ margin: "15px 0" }} />

        <div>
          <p
            style={{
              display: "flex",
              justifyContent: "space-between",
              margin: "6px 0",
            }}
          >
            <span>item Price</span>
            <span>₹{pay.itemprice}</span>
          </p>

          <p
            style={{
              display: "flex",
              justifyContent: "space-between",
              margin: "6px 0",
              color: "green",
            }}
          >
            <span>Discount</span>
            <span>- ₹{pay.discount}</span>
          </p>

          <h4
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "10px",
            }}
          >
            <span>Final Amount</span>
            <span>₹{pay.total}</span>
          </h4>
        </div>

        <button onClick={()=>{if(!token){navigate('/reg')}
        placeorder()
      }}
       
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
            background: "rgb(51, 191, 84)",
            color: "#rgb(51, 191, 84)",
            border: "none",
            borderRadius: "6px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Place Order
        </button>
      
      </div>
    </div>
  );
};

export default Cart;
