import { useState } from "react";
import "./form.css";
import { useNavigate } from "react-router-dom";

function Form() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    countryCode: "+91",
    phone: "",
    country: "",
    city: "",
    pan: "",
    aadhaar: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/result", { state: formData });
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2>Create Account</h2>
        <p className="form-subtitle">
          Register to apply for internship opportunities
        </p>

        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="form-row">
            <div className="form-group">
              <label>First Name</label>
              <input
                name="firstName"
                placeholder="First Name"
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Last Name</label>
              <input
                name="lastName"
                placeholder="Last Name"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Username */}
          <div className="form-group">
            <label>Username</label>
            <input
              name="username"
              placeholder="Username"
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email</label>
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password</label>
            <input
              name="password"
              type="password"
              placeholder="Minimum 8 characters"
              onChange={handleChange}
              required
            />
          </div>

          {/* Phone */}
          <div className="form-group">
            <label>Phone Number</label>
            <div className="phone-row">
              <select
                name="countryCode"
                onChange={handleChange}
                value={formData.countryCode}
              >
                <option>+91</option>
                <option>+1</option>
                <option>+44</option>
              </select>
              <input
                name="phone"
                placeholder="Phone Number"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Country */}
          <div className="form-group">
            <label>Country</label>
            <input
              name="country"
              placeholder="Country"
              onChange={handleChange}
              required
            />
          </div>

          {/* City */}
          <div className="form-group">
            <label>City</label>
            <input
              name="city"
              placeholder="City"
              onChange={handleChange}
              required
            />
          </div>

          {/* PAN */}
          <div className="form-group">
            <label>PAN</label>
            <input
              name="pan"
              placeholder="ABCDE1234F"
              onChange={handleChange}
              required
            />
          </div>

          {/* Aadhaar */}
          <div className="form-group">
            <label>Aadhaar</label>
            <input
              name="aadhaar"
              placeholder="12 digit Aadhaar"
              onChange={handleChange}
              required
            />
          </div>

          <button className="submit-btn">Create Account</button>
        </form>
      </div>
    </div>
  );
}

export default Form;
