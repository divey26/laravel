import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from './Layout';
import imageSrc from "./images/user.png";
import { useLocation } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const successMessage = params.get("message");

    if (successMessage) {
      setMessage(successMessage);
      setShowModal(true);
    }
  }, [location.search]);

  const onFinish = (e) => {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      setErrors({ confirmNewPassword: 'The two passwords do not match!' });
      return;
    }
    navigate('/verify');
  };

  return (
    <Layout>
      <div style={{ position: 'relative', height: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute',
          left: '16px',
          top: '45%',
          transform: 'translateY(-50%)',
          backgroundColor: '#2fb183',
          paddingRight: '60px',
          width: '350px',
          height: '600px',
          borderTopRightRadius: '16px',
          borderBottomRightRadius: '16px',
          boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
        }}>
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{
              width: '150px',
              height: '150px',
              borderRadius: '50%',
              backgroundColor: 'white',
              margin: '0 auto',
              overflow: 'hidden',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: '50px',
            }}>
              <img src={imageSrc} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
          <button style={{
            backgroundColor: 'white',
            color: 'black',
            width: '180px',
            borderRadius: '20px',
            margin: '10px 0',
            fontWeight: 'bold',
            padding: '10px',
            border: 'none',
          }}>Change Profile Picture</button>
          <br />
          <button 
            onClick={() => navigate('/')}
            style={{
              backgroundColor: 'white',
              color: 'black',
              width: '180px',
              borderRadius: '20px',
              margin: '10px 0',
              fontWeight: 'bold',
              padding: '10px',
              border: 'none',
            }}
          >
            Edit
          </button>

          <br />
          <button style={{
            backgroundColor: 'white',
            color: 'black',
            backgroundImage: 'linear-gradient(to top, rgba(47,177,131,255), white)',
            width: '180px',
            borderRadius: '20px',
            margin: '10px 0',
            fontWeight: 'bold',
            padding: '10px',
            border: 'none',
          }}>Change Password</button>
        </div>

        <div style={{
          position: 'absolute',
          right: '16px',
          top: '45%',
          transform: 'translateY(-50%)',
          backgroundColor: '#2fb183',
          width: '300px',
          height: '600px',
          borderTopLeftRadius: '300px',
          borderBottomLeftRadius: '300px',
          boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
        }}></div>

        <div style={{
          position: 'absolute',
          left: '54%',
          top: '45%',
          transform: 'translate(-50%, -50%)',
          backgroundImage: 'linear-gradient(to top, rgba(47,177,131,255), white)',
          width: '950px',
          height: '480px',
          boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
          overflow: 'hidden',
        }}>
          <form onSubmit={onFinish} style={{
            display: 'grid',
            padding: '150px',
            gridTemplateColumns: '150px auto',
            gap: '10px',
            alignItems: 'center',
          }}>
            <label htmlFor="currentpassword" style={{ fontWeight: 'bold' }}>Current Password</label>
            <input
              type="password"
              id="currentpassword"
              name="currentpassword"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter your Current Password"
              style={{
                padding: '10px',
                borderRadius: '8px',
                border: '1px solid #ccc',
                width: '100%',
              }}
            />
            {errors.currentPassword && <span style={{ color: 'red', fontSize: '12px' }}>{errors.currentPassword}</span>}

            <label htmlFor="newpassword" style={{ fontWeight: 'bold' }}>New Password</label>
            <input
              type="password"
              id="newpassword"
              name="newpassword"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter your New Password"
              style={{
                padding: '10px',
                borderRadius: '8px',
                border: '1px solid #ccc',
                width: '100%',
              }}
            />
            {errors.newPassword && <span style={{ color: 'red', fontSize: '12px' }}>{errors.newPassword}</span>}

            <label htmlFor="confirmnewpassword" style={{ fontWeight: 'bold' }}>Confirm New Password</label>
            <input
              type="password"
              id="confirmnewpassword"
              name="confirmnewpassword"
              value={confirmNewPassword}
              onChange={(e) => setConfirmNewPassword(e.target.value)}
              placeholder="Confirm your New Password"
              style={{
                padding: '10px',
                borderRadius: '8px',
                border: '1px solid #ccc',
                width: '100%',
              }}
            />
            {errors.confirmNewPassword && <span style={{ color: 'red', fontSize: '12px' }}>{errors.confirmNewPassword}</span>}

            <button type="submit" style={{
              backgroundColor: '#2fb183',
              color: 'white',
              marginLeft: "160px",
              padding: '10px 20px',
              border: 'none',
              borderRadius: '8px',
              width: '490px',
              marginTop: '20px',
              cursor: 'pointer',
            }}>
              Submit
            </button>
          </form>
        </div>

        {showModal && (
  <div style={{
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }}>
    <div style={{
      backgroundColor: '#a2dcc7',
      padding: '20px',
      borderRadius: '10px',
      textAlign: 'center',
      border: '5px solid #2ac20d',
      position: 'relative', // Added to make sure the X is positioned correctly inside the modal
    }}>
      <span 
        onClick={() => setShowModal(false)} 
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
        X
      </span>
      <p style={{ color: "black", fontSize: "20px" }}>{message}</p>
    </div>
  </div>
)}
      </div>
    </Layout>
  );
};

export default Dashboard;
