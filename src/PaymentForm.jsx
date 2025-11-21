import { useState } from "react";
import axios from "axios";
import './PaymentForm.css';

function PaymentForm() {
  const [form, setForm] = useState({
    fname: "",
    lname: "",
    email: "",
    phone: "",
    amount: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    productinfo: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:8080/api/payu/submit", form);
      alert(res.data.message);
    } catch (err) {
      alert("Payment Failed!");
    }
  };

  return (
    <div className="container">
      <h2>Payment Information</h2>

      <form onSubmit={handleSubmit}>
        <input type="text" name="firstname" placeholder="First Name" required onChange={handleChange} />
        <input type="text" name="lastname" placeholder="Last Name"  onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" required onChange={handleChange} />
        <input type="text" name="phone" placeholder="Phone" required onChange={handleChange} />
        <input type="number" name="amount" placeholder="Amount" required onChange={handleChange} />

        <input type="text" name="cardNumber" placeholder="Card Number" maxLength="16" required onChange={handleChange} />
        <input type="text" name="expiry" placeholder="Expiry (MM/YY)" required onChange={handleChange} />
        <input type="password" name="cvv" placeholder="CVV" maxLength="3" required onChange={handleChange} />
        <input type="text" name="productinfo" placeholder="Product Info" required onChange={handleChange} />

        <button type="submit">Pay Now</button>
      </form>
    </div>
  );
}

export default PaymentForm;
