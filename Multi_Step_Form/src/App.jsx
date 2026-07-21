import { useEffect, useState } from "react";
import "./App.css";
import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import Review from "./components/Review";

export default function App() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
  });

  useEffect(() => {
    const savedData = localStorage.getItem("formData");
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("formData", JSON.stringify(formData));
  }, [formData]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    localStorage.removeItem("formData");
    setSubmitted(true);
  };

  // Step Title
  const stepTitle = () => {
    switch (step) {
      case 1:
        return "Personal Information";
      case 2:
        return "Contact Information";
      case 3:
        return "Review & Submit";
      default:
        return "";
    }
  };

  if (submitted) {
    return (
      <div className="container">
        <div className="success">
          <h2>🎉 Form Submitted Successfully!</h2>
          <p>Thank you for submitting your details.</p>
        </div>

        <div className="review-box">
          <p>
            <strong>Name:</strong> {formData.name}
          </p>

          <p>
            <strong>Email:</strong> {formData.email}
          </p>

          <p>
            <strong>Phone:</strong> {formData.phone}
          </p>

          <p>
            <strong>City:</strong> {formData.city}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Multi-Step Form</h1>

      <p className="subtitle">
        Complete all steps to submit your information.
      </p>

      {/* Progress Bar */}

      <div className="progress">

        <div className={`circle ${step >= 1 ? "active" : ""}`}>
          1
        </div>

        <div className={`line ${step >= 2 ? "active-line" : ""}`}></div>

        <div className={`circle ${step >= 2 ? "active" : ""}`}>
          2
        </div>

        <div className={`line ${step >= 3 ? "active-line" : ""}`}></div>

        <div className={`circle ${step >= 3 ? "active" : ""}`}>
          3
        </div>

      </div>

      <h2 className="step-title">{stepTitle()}</h2>

      {step === 1 && (
        <Step1
          formData={formData}
          handleChange={handleChange}
          nextStep={() => setStep(2)}
        />
      )}

      {step === 2 && (
        <Step2
          formData={formData}
          handleChange={handleChange}
          prevStep={() => setStep(1)}
          nextStep={() => setStep(3)}
        />
      )}

      {step === 3 && (
        <Review
          formData={formData}
          prevStep={() => setStep(2)}
          handleSubmit={handleSubmit}
        />
      )}
    </div>
  );
}