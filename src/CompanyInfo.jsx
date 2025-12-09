import React from 'react'
import Feature from './Feature'

function CompanyInfo() {
  let data =[
    {
      "title":"competitive Pricing",
      "Description":"Get the Best Matket Rates for Your Agricalture Products"
    },
    {
      "title":"Fast Payments",
      "Description":"Receive Your Payment Properly after Sale Conformation"
    },
    {
      "title":"Expert Logistics",
      "Description":"your team handles all the details of transportation and delivery"
    },
  ]
  return (
    <div>
      
     <div 
  style={{
    position: "relative",      // 1. Creates the boundary for the absolute text
    marginLeft: "20%",         // Your requested margin
    width: "60%",              // Restricts width so image doesn't span full screen
    borderRadius: "15px",      // Optional: Rounds the corners
    overflow: "hidden"         // Keeps image corners rounded
  }}
>

</div>
  {/* Section 1: Why Sell With Us */}
<div 
  style={{
    marginLeft: "20%", 
    marginBottom: "40px", 
    fontFamily: "'Segoe UI', sans-serif", 
    maxWidth: "600px", 
    marginTop:"50px"// Keeps text from getting too wide to read
  }}
>
  <h1 style={{ color: "#333", fontSize: "32px", marginBottom: "12px", fontWeight: "700" }}>
    Why sell with us?
  </h1>
  <p style={{ color: "#555", fontSize: "18px", lineHeight: "1.6", margin: 0 }}>
    We offer competitive pricing, fast payments, and expert logistics to ensure a seamless experience for our partners.
  </p>
</div>

{/* Section 2: Join WhatsApp Card */}
<div 
  style={{
    marginLeft: "20%",
    padding: "30px",
    backgroundColor: "#F0FDF4", // Very light green background
    border: "1px solid #DCFCE7", // Subtle green border
    borderRadius: "16px",
    maxWidth: "540px",
    fontFamily: "'Segoe UI', sans-serif",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
    marginTop:"50px"
  }}
>
  <h3 style={{ margin: "0 0 10px 0", color: "#166534", fontSize: "22px" }}>
    Join your community 
  </h3>
  <p style={{ color: "#374151", marginBottom: "24px", fontSize: "16px" }}>
    Stay updated and connect with your company by joining our WhatsApp group.
  </p>
  
  <button 
    style={{
      backgroundColor: "#25D366", // Official WhatsApp Green
      color: "white",
      border: "none",
      padding: "12px 28px",
      borderRadius: "50px", // Pill shape
      fontSize: "16px",
      fontWeight: "bold",
      cursor: "pointer",
      boxShadow: "0 4px 6px rgba(37, 211, 102, 0.2)",
      transition: "transform 0.2s"
    }}
  >
    Join WhatsApp Group
  </button>
</div>

      <div style={{display:"flex",marginLeft:"20%",marginTop:"50px"}}>
      {
        data.map((val)=>(
          <Feature data={val}/>
        ))
      }
      </div>
     </div>
  )
}

export default CompanyInfo