import React from 'react'

function Feature({data}) {
  return (
    //   <div style={{display:"flex",marginLeft:"20%"}}>
      <div 
        style={{
          border: "1px solid #e0e0e0",       // Subtle light gray border
          borderRadius: "12px",              // Rounded corners
          display: "flex",
          flexDirection: "column",           // Stacks Title above Description
          padding: "24px",                   // Space inside the card
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)", // Soft drop shadow
          backgroundColor: "#ffffff",        // White background
          width: "300px",                    // Fixed width (adjust as needed)
          maxWidth: "100%",                  // Responsive safety
          transition: "transform 0.2s ease"  // Smooth hover effect preparation
        }}
      > 
        <h1 
          style={{
            fontSize: "22px",
            fontWeight: "bold",
            color: "#333333",
            margin: "0 0 12px 0",            // Remove default top margin, add bottom space
            fontFamily: "'Segoe UI', sans-serif"
          }}
        >
          {data.title}
        </h1>
        <p 
          style={{
            fontSize: "16px",
            color: "#666666",
            lineHeight: "1.5",               // Makes text easier to read
            margin: "0",
            fontFamily: "'Segoe UI', sans-serif"
          }}
        >
          {data.Description}
        </p>

      </div>
    //   </div>
  )
}

export default Feature