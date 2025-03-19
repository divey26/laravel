import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import imageSrc from "./images/email.png" 

const Verify = () => {
  const [verificationNo, setVerificationNo] = useState("");
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate(); // Initialize useNavigate

  const handleVerify = () => {
    console.log("Verifying with No:", verificationNo);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    navigate("/pass?message=Password Successfully Changed"); // Navigate to /pass with a success message
  };

  return (
    <div
      style={{
        backgroundImage: 'linear-gradient(to top, rgba(47,177,131,255), white)',
        minHeight: '100vh',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <h1 style={{ color: 'black', fontSize: '36px', textAlign: 'center' }}>
        <span style={{ color: '#2fb183' }}>Estate</span> Agency
      </h1>

      <div style={{ textAlign: "center", padding: "20px 0" }}>
        <img src={imageSrc} alt="Logo" style={{ width: "60%" }} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleVerify();
          }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '15px',
            alignItems: 'center',
            maxWidth: '400px',
            width: '100%',
            textAlign: 'center',
            padding: '20px',
            borderRadius: '8px',
          }}
        >
          <label htmlFor="verificationNo" style={{ fontSize: '16px', fontWeight: 'bold' }}>
            Enter Verification Code Here!!!!
          </label>
          <input
            type="text"
            id="verificationNo"
            value={verificationNo}
            onChange={(e) => setVerificationNo(e.target.value)}
            placeholder=" verification no"
            style={{
              padding: '10px',
              borderRadius: '10px',
              width: '230px',
              border: '1px solid #2ac20d',
              backgroundColor: "#a2dcc7",
              fontSize: '16px',
              textAlign: 'center',
            }}
            required
          />
          <button
            type="submit"
            style={{
              padding: '10px',
              backgroundColor: '#2ac20d',
              color: 'Black',
              border: 'none',
              width: '250px',
              borderRadius: '10px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            Verify
          </button>
        </form>
      </div>

      {showModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              backgroundColor: '#a2dcc7',
              padding: '20px',
              borderRadius: '10px',
              textAlign: 'center',
              border: '5px solid #2ac20d',
              width: '300px',
              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
              position: 'relative',
            }}
          >
            <button
              onClick={handleCloseModal}
              style={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                background: 'none',
                border: 'none',
                fontSize: '18px',
                cursor: 'pointer',
                color: 'red',
              }}
            >
              ✖
            </button>
            <h3 style={{ color: 'black' }}>Verified Successfully</h3>
          </div>
        </div>
      )}
    </div>
  );
};

export default Verify;
