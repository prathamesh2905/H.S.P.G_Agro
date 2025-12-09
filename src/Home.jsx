import React from "react";
import "./Home.css";
import { FaMapMarkerAlt, FaLeaf, FaFlask, FaPhoneAlt, FaIdCard, FaUniversity } from "react-icons/fa";

function Home() {
  return (
    <div className="home-wrapper">
      <h1 className="title">Soybean Market Rate</h1>
      <p className="subtitle">Current purchase price as of 08/12/2025, Saturday</p>

      <div className="price-payment-box">
        <div className="price-box">
          <p className="price-title">Price / Quintal</p>
          <p className="price-value">₹4570</p>
        </div>

        <div className="payment-box">
          <p className="payment-title">Payment</p>
          <p className="payment-time">Within 48 hours</p>
        </div>
      </div>
      <div className="two-column">
        <div>
          <h2 className="section-title">Address</h2>
          <p className="location"><FaMapMarkerAlt /> Partapur, Dahiphal Road, Taluka Kalamb, District Dharashiv</p>

          <h2 className="section-title">Quality Specifications</h2>
          <p className="quality-item"><FaLeaf /> Moisture: 10%</p>
          <p className="quality-item"><FaFlask /> Foreign Matter: 2%</p>
          <p className="quality-item"><FaLeaf /> Damaged Grains: 2%</p>
        </div>

        <div>
          <h2 className="section-title">Required Documents</h2>
          <p className="doc-item"><FaIdCard /> Aadhaar Card</p>
          <p className="doc-item"><FaUniversity /> Bank Passbook Xerox</p>
          <p className="doc-item"><FaUniversity /> 7/12 Xerox</p>
        </div>
      </div>

      <div className="two-column.heads-director">
        <div>
          <h2 className="section-title">Center Heads</h2>
          <div className="person">
            <div>
              <p className="person-name">Srinath Jadhav</p>
              <p className="person-number">9604450193</p>
            </div>
            <div className="call-btn"><FaPhoneAlt /></div>
          </div>

          <div className="person">
            <div>
              <p className="person-name">Vijay Barate</p>
              <p className="person-number">9130324274</p>
            </div>
            <div className="call-btn"><FaPhoneAlt /></div>
          </div>
        </div>

        <div>
          <h2 className="section-title">Directors</h2>

          <div className="person">
            <div>
              <p className="person-name">Harshal Gaikwad</p>
              <p className="person-number">8308413778</p>
            </div>
            <div className="call-btn"><FaPhoneAlt /></div>
          </div>

          <div className="person">
            <div>
              <p className="person-name">Shubham Gaikwad</p>
              <p className="person-number">9130963204</p>
            </div>
            <div className="call-btn"><FaPhoneAlt /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
