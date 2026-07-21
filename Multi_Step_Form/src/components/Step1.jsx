import { useState } from "react";

export default function Step1({ formData, handleChange, nextStep }) {
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};

    if (!formData.name.trim()) {
      e.name = "Name is required";
    }

    if (!formData.email.trim()) {
      e.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      e.email = "Invalid email address";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  return (
    <>
      <label htmlFor="name">Full Name</label>

      <input
        id="name"
        type="text"
        name="name"
        placeholder="Enter your full name"
        value={formData.name}
        onChange={handleChange}
      />

      {errors.name && <p className="error">{errors.name}</p>}

      <label htmlFor="email">Email Address</label>

      <input
        id="email"
        type="email"
        name="email"
        placeholder="Enter your email"
        value={formData.email}
        onChange={handleChange}
      />

      {errors.email && <p className="error">{errors.email}</p>}

      <button onClick={() => validate() && nextStep()}>
        Next →
      </button>
    </>
  );
}