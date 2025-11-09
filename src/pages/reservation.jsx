/*import React, { useState } from "react";
import "./reservations.css";

import { FaUser, FaClock, FaCalendarAlt, FaGlassCheers } from "react-icons/fa";

export default function Reservations() {
  const [seating, setSeating] = useState("outdoor");

  return (
    <div className="reservations-container">
      <h2 className="title">Reservations</h2>

      <div className="seating-type">
        <label>
          <input
            type="radio"
            name="seating"
            value="indoor"
            checked={seating === "indoor"}
            onChange={() => setSeating("indoor")}
          />
          Indoor seating
        </label>

        <label>
          <input
            type="radio"
            name="seating"
            value="outdoor"
            checked={seating === "outdoor"}
            onChange={() => setSeating("outdoor")}
          />
          Outdoor seating
        </label>
      </div>

      <div className="form-section">
        <div className="form-group">
          <label>Select Date</label>
         <div className="select-box">
  <FaCalendarAlt className="icon" />
  <input type="date" />
</div>

        </div>

        <div className="form-group">
          <label>Number of Diners</label>
          <div className="select-box">
            <FaUser className="icon" />
            <select>
              <option>No of Diners</option>
              <option>1 Diner</option>
              <option>2 Diner</option>
              <option>3 Diner</option>
              <option>4 Diner</option>
              <option>5 Diner</option>
              <option>6 Diner</option>
              <option>7 Diner</option>
              <option>8 Diner</option>
              <option>9 Diner</option>
              <option>10 Diner</option>

            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Occasion</label>
          <div className="select-box">
            <FaGlassCheers className="icon" />
            <select>
              <option>Occasion</option>
              <option>Birthday</option>
              <option>Anniversary</option>
              <option>Casual</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Select Time</label>
          <div className="select-box">
            <FaClock className="icon" />
            <select>
              <option>Select Time</option>
              <option>5:00 PM</option>
              <option>6:00 PM</option>
              <option>7:00 PM</option>
              <option>8:00 PM</option>
              <option>9:00 PM</option>
              <option>10:00 PM</option>
            </select>
          </div>
        </div>
      </div>

      <div className="images">
        <img src="https://i.ibb.co/3mFRWzW/outdoor.jpg" alt="outdoor" />
        <img src="https://i.ibb.co/DrK9ZzX/chef.jpg" alt="chef" />
        <img src="https://i.ibb.co/8xPcVNz/food.jpg" alt="food" />
      </div>

      <button className="reserve-btn">Reserve a Table</button>
    </div>
  );
}*/
import React, { useState } from "react";
import "./reservations.css";
import { FaUser, FaClock, FaCalendarAlt, FaGlassCheers } from "react-icons/fa";

export default function Reservations() {
  const [step, setStep] = useState(1);

  // Step 1 form data
  const [formData, setFormData] = useState({
    date: "",
    diners: "",
    time: "",
    occasion: "",
    seating: "",
  });

  // Step 2 details
  const [details, setDetails] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequest: "",
    agree: false,
  });

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleDetailsChange = (e) => {
    const { name, value, type, checked } = e.target;
    setDetails({
      ...details,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleReserveClick = () => {
  
    setStep(2);
  };

  const handleConfirm = () => {
     const { firstName, lastName, email, phone, agree } = details;
     if(!firstName || !lastName || !email || !phone || !agree) {
      alert("Please fill all required fields and agree to the Privacy Policy.");
      return;
     }
     const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
     if(!emailPattern.test(email)){
      alert("Please enter a valid email address.");
      return;
     }
     const phonePattern=/^[0-9]{10}$/;
     if(!phonePattern.test(phone)){
      alert("Please enter a valid 10-digit phone number.");
      return;
     }
     if(!agree){
      alert("You must agree to the Privacy Policy to proceed.");
      return;
     }
    alert("🎉 Reservation Confirmed! Thank you!");
  };

  return (
    <div className="reservations-container">
      {step === 1 && (
        <>
          <h2 className="title">Reservations</h2>
          <div className="form-section">
             <div className="form-group">
          <label>Select Date</label>
         <div className="select-box">
  <FaCalendarAlt className="icon" />
  <input type="date" />
</div>

        </div>

        <div className="form-group">
          <label>Number of Diners</label>
          <div className="select-box">
            <FaUser className="icon" />
            <select>
              <option>No of Diners</option>
              <option>1 Diner</option>
              <option>2 Diner</option>
              <option>3 Diner</option>
              <option>4 Diner</option>
              <option>5 Diner</option>
              <option>6 Diner</option>
              <option>7 Diner</option>
              <option>8 Diner</option>
              <option>9 Diner</option>
              <option>10 Diner</option>

            </select>
          </div>
        </div>

              <div className="form-group">
          <label>Select Time</label>
          <div className="select-box">
            <FaClock className="icon" />
            <select>
              <option>Select Time</option>
              <option>5:00 PM</option>
              <option>6:00 PM</option>
              <option>7:00 PM</option>
              <option>8:00 PM</option>
              <option>9:00 PM</option>
              <option>10:00 PM</option>
            </select>
          </div>
        </div>

            <div className="form-group">
              <label>Occasion</label>
              <div className="select-box">
                <FaGlassCheers className="icon" />
                <select
                  name="occasion"
                  value={formData.occasion}
                  onChange={handleFormChange}
                >
                  <option value="">Occasion</option>
                  <option>Birthday</option>
                  <option>Anniversary</option>
                  <option>Casual</option>
                </select>
              </div>
            </div>
          </div>

          <div className="seating-type">
            <label>
              <input
                type="radio"
                name="seating"
                value="indoor"
                checked={formData.seating === "indoor"}
                onChange={handleFormChange}
              />
              Indoor Seating
            </label>
            <label>
              <input
                type="radio"
                name="seating"
                value="outdoor"
                checked={formData.seating === "outdoor"}
                onChange={handleFormChange}
              />
              Outdoor Seating
            </label>
          </div>

          <div className="images">
            <img src="https://i.ibb.co/3mFRWzW/outdoor.jpg" alt="outdoor" />
            <img src="https://i.ibb.co/DrK9ZzX/chef.jpg" alt="chef" />
            <img src="https://i.ibb.co/8xPcVNz/food.jpg" alt="food" />
          </div>

          <button className="reserve-btn" onClick={handleReserveClick}>
            Reserve a Table
          </button>
        </>
      )}

      {step === 2 && (
        <div className="confirm-container">
          <h2 className="title">Confirm Your Reservation</h2>
          <div className="details-grid">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={details.firstName}
              onChange={handleDetailsChange}
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={details.lastName}
              onChange={handleDetailsChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={details.email}
              onChange={handleDetailsChange}
            />
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={details.phone}
              onChange={handleDetailsChange}
            />
            <textarea
              name="specialRequest"
              placeholder="Special Request"
              value={details.specialRequest}
              onChange={handleDetailsChange}
            ></textarea>
          </div>

          <div className="privacy-check">
            <label>
              <input
                type="checkbox"
                name="agree"
                checked={details.agree}
                onChange={handleDetailsChange}
              />{" "}
              You agree to our friendly Privacy Policy
            </label>
          </div>

          <div className="images">
            <img src="https://i.ibb.co/3mFRWzW/outdoor.jpg" alt="outdoor" />
            <img src="https://i.ibb.co/DrK9ZzX/chef.jpg" alt="chef" />
            <img src="https://i.ibb.co/8xPcVNz/food.jpg" alt="food" />
          </div>

          <button className="reserve-btn" onClick={handleConfirm}>
            Confirm Reservation
          </button>
        </div>
      )}
    </div>
  );
}
