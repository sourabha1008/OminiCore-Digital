
import React, { useEffect, useState } from "react";

function Billing() {
  let [bill, setbill] = useState([]);

  let data = async () => {
    let response2 = await fetch("http://localhost:4000/billing");
    let resu = await response2.json();
    setbill(resu);
  };

  useEffect(() => {
    data();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Billing Details</h2>

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Product</th>
            <th>Qty</th>
            <th>Full Address</th>
            <th>Building</th>
            <th>Pin</th>
            <th>Item Price</th>
            <th>Discount</th>
            <th>Total</th>
          </tr>
        </thead>

        <tbody>
          {bill.map((item, index) => (
            <tr key={index}>
              <td>{item.id}</td>
              <td>{item.email}</td>
              <td>{item.productname}</td>
              <td>{item.qty}</td>
              <td>{item.fulldelivery}</td>
              <td>{item.Building}</td>
              <td>{item.pin}</td>
              <td>₹{item.itemprice}</td>
              <td>₹{item.discount}</td>
              <td><b>₹{item.total}</b></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Billing;
