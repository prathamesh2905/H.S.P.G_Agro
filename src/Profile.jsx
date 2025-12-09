import React, { useState } from 'react';
import './Profile.css';

function Profile() {
  const initialData = {
    username: '',
    surname: '',
    number: '',
    address: '',
    password: ''
  };

  const [formData, setFormData] = useState(initialData);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    setFormData(initialData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="profile-container">
      <div className="profile-content">
        
        {/* The Agro Header */}
        <div className="form-header">
          <h1>Create Your Farmer Account</h1>
          <p className="subtitle">Join our network to sell your products directly to us.</p>
        </div>

        {/* The Form Card */}
        <div className="registration-container"> 
          <form onSubmit={handleSubmit}>
            <h2 style={{margin: 0, textAlign: 'center'}}>Sign Up</h2>
            <p style={{textAlign: 'center', color: '#666', marginBottom: '20px'}}>
              Create your account below
            </p>

            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter First Name"
            />
            <input
              type="text"
              name="surname"
              value={formData.surname}
              onChange={handleChange}
              placeholder="Enter Surname"
            />
            <input
              type="tel"
              name="number"
              value={formData.number}
              onChange={handleChange}
              placeholder="Enter Mobile Number"
            />
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter Address"
            />
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter Password"
            />

            <button type='submit'>Register</button>
          </form>
        </div>

      </div>
    </div>
  ); 
}

export default Profile;