export default function Review({ formData, prevStep, handleSubmit }) {
  return (
    <>
      <div className="review-box">
        <h3>Review Your Details</h3>

        <div className="review-item">
          <div className="label">👤 Full Name</div>
          <div className="value">{formData.name}</div>
        </div>

        <div className="review-item">
          <div className="label">📧 Email Address</div>
          <div className="value">{formData.email}</div>
        </div>

        <div className="review-item">
          <div className="label">📱 Phone Number</div>
          <div className="value">{formData.phone}</div>
        </div>

        <div className="review-item">
          <div className="label">🏙️ City</div>
          <div className="value">{formData.city}</div>
        </div>
      </div>

      <div className="buttons">
        <button onClick={prevStep}>← Previous</button>

        <button onClick={handleSubmit}>
          ✅ Submit
        </button>
      </div>
    </>
  );
}