import React, { useEffect, useState } from "react";
import TopBar from "./TopBar";
import Dashboard from "./Dashboard";

const Home = () => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const frontUrl = process.env.REACT_APP_FRONTEND_URL;
  const apiUrl = process.env.REACT_APP_API_URL;

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const tokenFromUrl = urlParams.get("token");

    console.log("Token from URL:", tokenFromUrl);

    if (tokenFromUrl) {
      localStorage.setItem("token", tokenFromUrl);
      setToken(tokenFromUrl);
      window.history.replaceState({}, document.title, window.location.pathname);
    } else {
      const storedToken = localStorage.getItem("token");
      console.log("Token from localStorage:", storedToken);

      if (storedToken) {
        setToken(storedToken);
      } else {
        window.location.href = `${frontUrl}/login`;
        return;
      }
    }
  }, []);

  useEffect(() => {
    if (!token) return;

    console.log("Token used in fetch:", token);

    fetch(`${apiUrl}/user/profile`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Unauthorized");
        return res.json();
      })
      .then((data) => {
        setUser(data);
      })
      .catch(() => {
        localStorage.removeItem("token");
        window.location.href = `${frontUrl}/login`;
      });
  }, [token]);

  if (!user) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
        <p className="loading-text">Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <>
      <TopBar
        first={user?.firstName || ""}
        last={user?.lastName || ""}
        email={user?.email || ""}
        frontUrl={frontUrl}
        apiUrl={apiUrl}
      />
      <Dashboard />
    </>
  );
};

export default Home;
