import React, { useState } from "react";
import { HomeOutlined, CalculatorOutlined, MessageOutlined, BellOutlined, DownOutlined, CalendarOutlined } from "@ant-design/icons";
import { Layout, Button, Dropdown, Menu, Input } from "antd"; // Add Menu and Input here
import { useNavigate, useLocation } from "react-router-dom"; // Use useLocation to get the current route
import imageSrc from "./images/user.png";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

import { Badge } from 'antd';
import footerNew from './footer'
import imgpro from "./images/pro.jpg";

const { Header, Content, Footer, Sider } = Layout;
const { Search } = Input; // Import Search component

const adminUserItems = [
  { key: "1", icon: <HomeOutlined />, label: "Dashboard", path: "/dashboard" },
  { key: "2", icon: <HomeOutlined />, label: "Your Properties", path: "/your-properties" },
  { key: "3", icon: <HomeOutlined />, label: "Approved", path: "/approves" },
  { key: "4", icon: <HomeOutlined />, label: "Verification", path: "/verification" },
  { key: "5", icon: <HomeOutlined />, label: "Rejected", path: "/rejection" },
  { key: "6", icon: <HomeOutlined />, label: "Add properties", path: "/add-properties" },
  { key: "7", icon: <HomeOutlined />, label: "Profile", path: "/" }, // Updated key and path for Profile
];

const dropdownMenu = (
  <Menu>
    <Menu.Item key="1">Option 1</Menu.Item>
    <Menu.Item key="2">Option 2</Menu.Item>
    <Menu.Item key="3">Option 3</Menu.Item>
  </Menu>
);

const App = ({ children, userType }) => {
  const navigate = useNavigate();
  const location = useLocation(); // Get current location
  const [collapsed, setCollapsed] = useState(false);

  // Handle menu item click
  const handleMenuClick = (item) => {
    navigate(item.path); // Use path for navigation
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
        width={200}
        style={{
          backgroundColor: "#41ce8e",
          overflow: "hidden",
          position: "fixed",
          height: "100vh",
          left: 0,
        }}
      >
        <div style={{ textAlign: "center", padding: "20px 0" }}>
          <img src={imageSrc} alt="Logo" style={{ width: "60%" }} />
        </div>
        <div style={{ padding: "10px" }}>
          {adminUserItems.map((item) => (
            <Button
              key={item.key}
              icon={item.icon}
              onClick={() => handleMenuClick(item)}
              style={{
                width: "100%",
                height: "45px",
                marginBottom: "30px",
                borderRadius: "24px",
                textAlign: "left",
                fontWeight: "bold",
                display: "flex",
                justifyContent: "flex-start",
                paddingLeft: collapsed ? "5px" : "40px",
                justifyContent: collapsed ? "center" : "flex-start",
                border: "3px solid #666666", // Updated border color
                background: location.pathname === item.path
                  ? "linear-gradient(to top, #666666, white)" // Highlight active page with red
                  : "linear-gradient(to top, #2fb183, white)", // Default color
              }}
            >
              {!collapsed && item.label}
            </Button>
          ))}
        </div>
      </Sider>

      <Layout style={{ marginLeft: collapsed ? 80 : 200 }}>
        <Header
          style={{
            top: 0,
            left: collapsed ? 80 : 200,
            width: `calc(100% - ${collapsed ? 80 : 200}px)`,
            height: "64px",
            backgroundColor: "rgba(255, 255, 255, 0)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 1,
            padding: "0 20px",
          }}
        >
          <div
            style={{
              flex: 1,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Search
              placeholder="Search..."
              style={{
                marginLeft: 100,
                width: 800,
                backgroundColor: "#0c8a04", // Change the background color
                borderRadius: "24px", // Optional: To match the button style
                color: "white", // Text color inside the input field
              }}
              onSearch={(value) => console.log(value)}
            />
            <div style={{ display: "flex", gap: "10px", marginLeft: "20px" }}>
              <Button icon={<CalendarOutlined />} style={{ color: "#0c8a04" }} />
              <Button icon={<MessageOutlined />} style={{ color: "#0c8a04" }} />
              <Badge count={5} style={{ backgroundColor: "red" }}>
                <Button icon={<BellOutlined />} style={{ color: "white", backgroundColor: "#0c8a04" }} />
              </Badge>
            </div>
            <Dropdown overlay={dropdownMenu}>
              <Button
                style={{
                  height: "50px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  backgroundColor: "#0c8a04",
                }}
              >
                <img
                  src={imgpro}
                  alt="Profile"
                  style={{
                    width: "30px",
                    height: "30px",
                    borderRadius: "50%",
                  }}
                />
                Dropdown <DownOutlined />
              </Button>
            </Dropdown>
          </div>
        </Header>

        <Content style={{ marginTop: 10, padding: 24, overflow: "hidden" }}>
          <div
            style={{
              padding: 0,
              minHeight: 360,
              backgroundColor: "white",
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: "10px",
            }}
          >
            {children}
          </div>
        </Content>

        <Footer className="footer">
          {/* Get in Touch Section */}
          <div className="footer-section">
            <h3>Get in Touch</h3>
            <p>123 Street, Colombo, Sri Lanka</p>
            <p> +123-456-7890</p>
            <p>info@example.com</p>

            <div className="social-icons">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <FaFacebook className="icon" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <FaTwitter className="icon" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <FaInstagram className="icon" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <FaLinkedin className="icon" />
              </a>
            </div>
          </div>

          {/* Quick Links Section */}
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Our Services</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Photo Gallery Section */}
          <div className="footer-section">
            <h3>Photo Gallery</h3>
            <div className="photo-gallery">
              {[...Array(6)].map((_, index) => (
                <img key={index} src="/image.png" alt="Gallery" />
              ))}
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="footer-section newsletter">
            <h3>Newsletter</h3>
            <p>Dolor amet sit justo amet elitr clita ipsum elitr est.</p>
            <input type="text" placeholder="Your email" />
            <button>Sign Up</button>
          </div>
        </Footer>
      </Layout>
    </Layout>
  );
};

export default App;