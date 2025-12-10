import React, { useState } from "react";
import axios from "axios";

function App() {
  const [amount, setAmount] = useState("");

  const handlePayment = async () => {
    const { data } = await axios.post(
      "https://payment-backend-t5mk.onrender.com/order",
      {
        amount,
      }
    );

    const options = {
      key: "rzp_test_RpU0UL6WgxFAwM",
      amount: data.amount,
      currency: data.currency,
      name: "Test Payment",
      description: "Payment for demo",
      order_id: data.id,
      handler: function (response) {
        alert(
          "Payment Successful! Payment ID: " + response.razorpay_payment_id
        );
      },
      prefill: {
        name: "Abhash",
        email: "abhashsingh28@gmail.com",
        contact: "7355947339",
      },
      theme: {
        color: "#3399cc",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={handlePayment}>Pay</button>
    </div>
  );
}

export default App;
