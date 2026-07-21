import { useState } from "react";

export default function Step2({
  formData,
  handleChange,
  prevStep,
  nextStep,
}) {
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};

    if (!formData.phone.trim()) {
      e.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      e.phone = "Phone number must contain exactly 10 digits";
    }

    if (!formData.city.trim()) {
      e.city = "City is required";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  return (
    <>
      <label htmlFor="phone">Phone Number</label>

      <input
        id="phone"
        type="tel"
        name="phone"
        placeholder="Enter your 10-digit phone number"
        value={formData.phone}
        onChange={handleChange}
        maxLength="10"
      />

      {errors.phone && <p className="error">{errors.phone}</p>}

      <label htmlFor="city">City</label>

      <input
        id="city"
        type="text"
        name="city"
        placeholder="Enter your city"
        value={formData.city}
        onChange={handleChange}
      />

      {errors.city && <p className="error">{errors.city}</p>}

      <div className="buttons">
        <button onClick={prevStep}>← Previous</button>

        <button onClick={() => validate() && nextStep()}>
          Next →
        </button>
      </div>
    </>
  );
}