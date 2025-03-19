import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "antd";  // Import Ant Design Button

const HomePage = () => {
    const navigate = useNavigate();

    return (
        <div>
            <h1>Home Page!</h1>
            <Button type="primary" onClick={() => navigate("/about")}>
                Go to About Page
            </Button>
        </div>
    );
};

export default HomePage;
