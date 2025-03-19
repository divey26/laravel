import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate hook
import Layout from './Layout';
import { EditOutlined } from "@ant-design/icons";
import imageSrc from "./images/user.png"; // Assuming this is the image source

const Dashboard = () => {
  const navigate = useNavigate(); // Initialize useNavigate hook

  const handleChangePassword = () => {
    navigate('/pass'); // Navigate to /pass route when the button is clicked
  };

  return (
    <Layout>
      <div className="about" style={{ position: 'relative', height: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div style={rectangleStyle}>
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            {/* Circle with Image */}
            <div style={circleStyle}>
              <img src={imageSrc} alt="User" style={imageStyle} />
            </div>
          </div>
          
          <button style={buttonStyle}>Change Profile Picture</button>
          <br />
          <button style={editbuttonStyle}>Edit</button>
          <br />
          <button style={buttonStyle} onClick={handleChangePassword}>Change Password</button> {/* Add onClick handler */}
        
        </div>
        
        <div style={halfCircleStyle}>
        <button style={editButtonInsideCircleStyle}><EditOutlined/></button>

        </div>
        
        {/* Overlay Rectangle with Form */}
        <div style={overlayRectangleStyle}>
          <form style={formStyle}>
            <label style={labelStyle}>Full Name</label>
            <input type="text" placeholder="Enter your full name" style={inputStyle} required />
            
            <label style={labelStyle}>NIC</label>
            <input type="text" placeholder="Enter your NIC" style={inputStyle} required />
            
            <label style={labelStyle}>Address</label>
            <input type="text" placeholder="Enter your address" style={inputStyle} required />
            
            <label style={labelStyle}>Phone No</label>
            <input type="text" placeholder="Enter your phone number" style={inputStyle} required />
            
            <label style={labelStyle}>Email</label>
            <input type="email" placeholder="Enter your email" style={inputStyle} required />
          </form>
        </div>
      </div>
    </Layout>
  );
};

const rectangleStyle = {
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
};

const halfCircleStyle = {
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
};

const editButtonInsideCircleStyle = {
  position: 'absolute',
  top: '50%',  // Center vertically
  left: '60%', // Center horizontally
  transform: 'translate(-50%, -50%)', // Perfect centering
  backgroundColor: '#2fb183',
  color: 'Black',
  border: 'none',
  borderRadius: '10px',
  padding: '5px 10px',
  fontSize: '30px',
  cursor: 'pointer',
};


const overlayRectangleStyle = {
  position: 'absolute',
  left: '54%',
  top: '45%',
  transform: 'translate(-50%, -50%)',
  backgroundColor: '#41ce8e',
  width: '950px',
  height: '480px',
  borderRadius: '16px',
  boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
  overflow: 'hidden', // Ensures no scroll bars
};

const buttonStyle = {
  backgroundColor: 'white',
  top: '10%',
  color: 'black',
  width: '180px',
  height:'40px',
  borderRadius: '20px',
  margin: '10px 0',
  fontWeight: 'bold',
  border: 'none',
  cursor: 'pointer',
  border:'5px solid #41ce8e',
};

const editbuttonStyle = {
  backgroundColor: 'white',
  top: '10%',
  color: 'white',
  width: '180px',
  height:'40px',
  backgroundImage: 'linear-gradient(to top, rgba(47,177,131,255), white)',
  borderRadius: '20px',
  margin: '10px 0',
  fontWeight: 'bold',
  border: 'none',
  cursor: 'pointer',
  border:'5px solid #41ce8e',

};

// Circle style
const circleStyle = {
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
};

// Image style inside the circle
const imageStyle = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
};

// Form Styles
const formStyle = {
  padding: '20px',
  display: 'grid',
  padding: '90px',
  gridTemplateColumns: '150px auto',
  gap: '10px',
  alignItems: 'center',
  fontFamily: 'Courier, monospace',
  fontWeight: 'bold',
};

const labelStyle = {
  fontWeight: 'bold',
};

const inputStyle = {
  padding: '10px',
  borderRadius: '10px',
  width: '600px',
  border: '1px solid #2ac20d',
  fontSize: '16px',
  textAlign: 'center',
};

export default Dashboard;
