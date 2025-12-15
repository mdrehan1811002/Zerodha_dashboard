import React, { useState, useEffect } from "react";

const Summary = () => {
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

  const FirstLatterCap = (str) => {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  };

  return (
    <div className="container ">
      <div className="border-bottom">
        <h1 className="my-3 fs-2 " style={{ fontWeight: "300" }}>
          Hi, {FirstLatterCap(user?.firstName || "")}{" "}
          {FirstLatterCap(user?.lastName || "")}
        </h1>
      </div>

      <div className="row my-5 border-bottom">
        <div className="col-12 col-sm-6 col-lg-3 my-3 text-center text-md-start border-end px-2 custom-border-end-md">
          <p>
            <i className="fa-solid fa-circle-notch"></i> equity
          </p>
          <h1 style={{ fontWeight: "300" }}>0</h1>
          <p>Margin available</p>
        </div>

        <div className="col-12 col-sm-6 col-lg-3 my-3 text-center text-md-start px-2 custom-border-end-md">
          <p>Margins used &nbsp; &nbsp; &nbsp;0</p>
          <p>Opening balance &nbsp;0</p>
          <a href="" style={{ color: "blue" }}>
            View statement
          </a>
        </div>
        <div className="col-12 col-sm-6 col-lg-3 my-3 text-center text-md-start border-end px-2 custom-border-end-md">
          <p>
            <i className="fa-solid fa-droplet"></i> commodity
          </p>
          <h1 style={{ fontWeight: "300" }}>0</h1>
          <p>Margin available</p>
        </div>
        <div className="col-12 col-sm-6 col-lg-3 my-3 text-center text-md-start px-2 custom-border-end-md">
          <p>Margins used &nbsp; &nbsp; &nbsp;0</p>
          <p>Opening balance &nbsp;0</p>
          <a href="" style={{ color: "blue" }}>
            View statement
          </a>
        </div>
      </div>

      <div className="row border-bottom py-5">
        <div className="col-12 text-center  ">
          <img
            src="https://kite.zerodha.com/static/images/illustrations/holdings.svg"
            className="w-25 mx-auto d-block "
          />
          <p>
            You don't have any stocks in your DEMAT yet. Get started <br /> with
            absolutely free equity investments.
          </p>
          <p></p>

          <button className="btn btn-primary py-2 px-4">Start investing</button>
        </div>
      </div>

      <div className="row border-bottom my-5 py-5">
        <div className="col-12 col-md-6 text-center  ">
          <img
            src="https://kite.zerodha.com/static/images/illustrations/holdings.svg"
            className="w-75 mx-auto d-block "
          />
        </div>
        <div className="col-12 col-md-6 text-center  ">
          <img
            src="https://kite.zerodha.com/static/images/illustrations/positions.svg"
            className="w-25 mx-auto d-block "
          />
          <p>You don't have any positions yet</p>
          <p></p>

          <button className="btn btn-primary py-2 px-4">Start investing</button>
        </div>
      </div>
    </div>
  );
};

export default Summary;
