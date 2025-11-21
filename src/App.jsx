import { useState } from 'react'
import './App.css'
import axios from "axios";
import PaymentForm from './PaymentForm.jsx';

 function App() {
     const [showForm, setShowForm] = useState(false);

   return (
     <>
  
    <div style={{ padding: "20px" }}>

      {/* FIRST PAGE: ONLY CHECKOUT BUTTON */}
      {!showForm && (
        <button
          style={{ padding: "12px 25px", fontSize: "18px" }}
          onClick={() => setShowForm(true)}
        >
          Checkout
        </button>
      )}

      {/* WHEN CLICKED → SHOW PAYMENT FORM */}
      {showForm && <PaymentForm />}
    </div>
     </>
   )
 }

export default App;
