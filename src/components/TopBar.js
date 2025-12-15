import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

const TopBar = ({ first, last, email, frontUrl, apiUrl }) => {
  const location = useLocation();
  const dropdownRef = useRef(null);

  let [isOpens, setIsOpens] = useState(false);
  // ✅ Close dropdown when route changes
  useEffect(() => {
    setIsOpens(false);
  }, [location.pathname]);

  // ✅ Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpens(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function capitalizeFirstLetter(name) {
    if (!name) return ""; // agar empty ya undefined ho toh empty string return karo
    return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
  }

  const First = capitalizeFirstLetter(first);
  const Last = capitalizeFirstLetter(last);

  // logout route

  const logout = async () => {
    try {
      const token = localStorage.getItem("token"); // ya jahan aap token store karte ho

      const response = await fetch(`${apiUrl}/logout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // JWT token header me bhejna
        },
      });

      if (response.ok) {
        // Logout successful, ab token client se remove karo
        localStorage.removeItem("token");
        alert("Logout successful");
        // Redirect ya state update karo
        window.location.href = `${frontUrl}/login`; // ya React Router se navigate
      } else {
        const data = await response.json();
        alert("Logout failed: " + data.message);
      }
    } catch (error) {
      console.error("Logout error:", error);
      alert("Something went wrong");
    }
  };

  return (
    <div
      className="container-fluid shadow-sm border-bottom"
      style={{
        position: "fixed",
        zIndex: "999",
        width: "100%",
        top: "0",
        left: "0",
        right: "0",
        backgroundColor: "white",
        height: "60px",
      }}
    >
      <div className="row  ">
        <div className="d-none d-lg-block col-lg-4 border-end">
          <div
            className="d-flex justify-content-between align-items-center"
            style={{ height: "60px" }}
          >
            <div className="d-flex align-items-center gap-2">
              <a
                href=""
                style={{
                  textDecoration: "none",
                  fontSize: "13px",
                  color: "black",
                  fontWeight: "600",
                }}
              >
                NIFTY 50
              </a>
              <p className="mb-0" style={{ fontSize: "12px", color: "green" }}>
                25075.47{" "}
                <span style={{ fontSize: "10px", color: "gray" }}>
                  -17.85 (-0.07%)
                </span>
              </p>
            </div>

            <div className="d-flex align-items-center gap-2">
              <a
                href=""
                style={{
                  textDecoration: "none",
                  fontSize: "13px",
                  color: "black",
                  fontWeight: "600",
                }}
              >
                NIFTY 50
              </a>
              <p
                className="mb-0"
                style={{ fontSize: "12px", color: "green", lineHeight: "1" }}
              >
                25075.47{" "}
                <span style={{ fontSize: "10px", color: "gray" }}>
                  -17.85 (-0.07%)
                </span>
              </p>
            </div>
          </div>
        </div>
        <div className=" d-flex col-12 col-lg-8 p-0">
          <div
            className=" custom-border-end d-flex justify-content-between align-items-center"
            style={{ width: "80%", height: "60px" }}
          >
            <div className="d-flex align-items-center my-3">
              <img
                src="https://kite.zerodha.com/static/images/kite-logo.svg"
                style={{ width: "40px", marginLeft: "10px" }}
              />
            </div>
            <div className=" dashbord-menu d-none d-lg-block">
              <ul className="nav">
                <li className="nav-item">
                  <NavLink
                    to={"/"}
                    href=""
                    className={({ isActive }) =>
                      "nav-link" +
                      (isActive || location.pathname === "/"
                        ? " active-link"
                        : "")
                    }
                  >
                    Dashboard
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    to={"/orders"}
                    href=""
                    className={({ isActive }) =>
                      "nav-link" + (isActive ? " active-link" : "")
                    }
                  >
                    Orders
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    to={"/holdings"}
                    href=""
                    className={({ isActive }) =>
                      "nav-link" + (isActive ? " active-link" : "")
                    }
                  >
                    Holdings
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    to={"/positions"}
                    href=""
                    className={({ isActive }) =>
                      "nav-link" + (isActive ? " active-link" : "")
                    }
                  >
                    Positions
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    to={"/bids"}
                    className={({ isActive }) =>
                      "nav-link" + (isActive ? " active-link" : "")
                    }
                  >
                    Bids
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    to={"/funds"}
                    href=""
                    className={({ isActive }) =>
                      "nav-link" + (isActive ? " active-link" : "")
                    }
                  >
                    Funds
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>

          <div
            className=" d-flex justify-content-center align-items-center "
            style={{ width: "290px", height: "60px" }}
          >
            <ul className="nav icon-list  ">
              <li className="nav-item">
                <a href="" className="nav-link m-0 p-0 me-4">
                  <i className="fa-solid fa-cart-plus "></i>
                </a>
              </li>
              <li className="nav-item">
                <a href="" className="nav-link m-0 p-0 me-4 ">
                  <i className="fa-solid fa-bell "></i>
                </a>
              </li>
              <li className="nav-item " ref={dropdownRef}>
                <a
                  href=""
                  className="nav-link  d-flex justify-content-center align-items-center m-0 p-0 "
                  onClick={(e) => {
                    e.preventDefault();
                    setIsOpens((prev) => !prev);
                  }}
                >
                  <p
                    className=" me-2"
                    style={{
                      marginBottom: "0",
                      borderRadius: "50%",
                      backgroundColor: "#efcdff",
                      color: "#7d3b9c",
                      padding: "5px",
                      fontSize: "12px",
                    }}
                  >
                    {first[0].toUpperCase()}
                    {last[0].toUpperCase()}
                  </p>
                  <span> EXH517</span>
                </a>

                {isOpens && (
                  <div
                    className="profile-dropdown d-none d-lg-block"
                    style={{
                      position: "absolute",
                      width: "350px",
                      backgroundColor: "white",
                      boxShadow: "0 0 10px rgba(0,0,0,0.1)",
                      top: "62px",
                      right: "20px",
                      borderRadius: "5px",
                      zIndex: 1000,
                      fontSize: "14px",
                    }}
                  >
                    <ul className="list-unstyled px-2">
                      <li className="mb-2 border-bottom m-0">
                        <NavLink
                          to={"/profile"}
                          className={({ isActive }) =>
                            "nav-link" + (isActive ? " active-link" : "")
                          }
                        >
                          <div className="d-flex justify-content-between align-items-center">
                            <div>
                              <p className="m-0 fs-5">
                                {First} {Last}
                              </p>
                              <span style={{ fontSize: "13px" }}>{email}</span>
                            </div>
                            <div>
                              <i className="fa-regular fa-pen-to-square"></i>
                            </div>
                          </div>
                        </NavLink>
                      </li>
                      <li className="mb-2 border-bottom ">
                        <NavLink
                          to={"/settings"}
                          className={({ isActive }) =>
                            "nav-link" + (isActive ? " active-link" : "")
                          }
                        >
                          <div className="d-flex justify-content-between align-items-center">
                            <span>Privacy Mode</span>
                            <i className="fa-solid fa-toggle-off fs-4"></i>
                          </div>
                        </NavLink>
                      </li>
                    </ul>

                    <ul className="list-unstyled px-2 border-bottom">
                      <li>
                        <NavLink
                          to={""}
                          className={({ isActive }) =>
                            "nav-link" + (isActive ? " active-link" : "")
                          }
                        >
                          Console
                        </NavLink>
                      </li>

                      <li>
                        <NavLink
                          to={"/logout"}
                          className={({ isActive }) =>
                            "nav-link" + (isActive ? " active-link" : "")
                          }
                        >
                          Coin
                        </NavLink>
                      </li>

                      <li>
                        <NavLink
                          to={"/logout"}
                          className={({ isActive }) =>
                            "nav-link" + (isActive ? " active-link" : "")
                          }
                        >
                          Support{" "}
                        </NavLink>
                      </li>

                      <li>
                        <NavLink
                          to={"/logout"}
                          className={({ isActive }) =>
                            "nav-link" + (isActive ? " active-link" : "")
                          }
                        >
                          Invite Friends
                        </NavLink>
                      </li>
                    </ul>

                    <ul className="list-unstyled px-2 border-bottom">
                      <li>
                        <NavLink
                          to={""}
                          className={({ isActive }) =>
                            "nav-link" + (isActive ? " active-link" : "")
                          }
                        >
                          Tour Kite
                        </NavLink>
                      </li>

                      <li>
                        <NavLink
                          to={""}
                          className={({ isActive }) =>
                            "nav-link" + (isActive ? " active-link" : "")
                          }
                        >
                          Keyboard Shortcuts
                        </NavLink>
                      </li>

                      <li>
                        <NavLink
                          to={""}
                          className={({ isActive }) =>
                            "nav-link" + (isActive ? " active-link" : "")
                          }
                        >
                          User Manual
                        </NavLink>
                      </li>

                      <li className="">
                        <NavLink
                          to={""}
                          className={({ isActive }) =>
                            "nav-link" + (isActive ? " active-link" : "")
                          }
                        >
                          <button
                            className="nav-link btn btn-link p-0"
                            onClick={logout}
                            style={{ cursor: "pointer" }}
                          >
                            Logout
                          </button>
                        </NavLink>
                      </li>
                    </ul>
                  </div>
                )}

                {isOpens && (
                  <div
                    className="profile-dropdown d-block d-lg-none"
                    style={{
                      position: "absolute",
                      width: "350px",
                      backgroundColor: "white",
                      boxShadow: "0 0 10px rgba(0,0,0,0.1)",
                      top: "62px",
                      right: "20px",
                      borderRadius: "5px",
                      zIndex: 1000,
                      fontSize: "14px",
                    }}
                  >
                    <ul className="list-unstyled px-2">
                      <li className="mb-2 border-bottom m-0">
                        <NavLink
                          to={"/profile"}
                          className={({ isActive }) =>
                            "nav-link" + (isActive ? " active-link" : "")
                          }
                        >
                          <div className="d-flex justify-content-between align-items-center">
                            <div>
                              <p className="m-0 fs-5">Md Rehan</p>
                              <span style={{ fontSize: "13px" }}>
                                mdrehansistect@gmail.com
                              </span>
                            </div>
                            <div>
                              <i className="fa-regular fa-pen-to-square"></i>
                            </div>
                          </div>
                        </NavLink>
                      </li>
                      <li className="mb-2 border-bottom ">
                        <NavLink
                          to={"/settings"}
                          className={({ isActive }) =>
                            "nav-link" + (isActive ? " active-link" : "")
                          }
                        >
                          <div className="d-flex justify-content-between align-items-center">
                            <span>Privacy Mode</span>
                            <i className="fa-solid fa-toggle-off fs-4"></i>
                          </div>
                        </NavLink>
                      </li>

                      <li className="mb-2 border-bottom ">
                        <NavLink
                          to={"/watchlist"}
                          className={({ isActive }) =>
                            "nav-link" + (isActive ? " active-link" : "")
                          }
                        >
                          <i className="fa-regular fa-bookmark me-3"></i>
                          Market Watch
                        </NavLink>
                      </li>

                      <li className="mb-2 border-bottom ">
                        <NavLink
                          to={"/"}
                          className={({ isActive }) =>
                            "nav-link" + (isActive ? " active-link" : "")
                          }
                        >
                          <i className="fa-brands fa-nfc-directional me-3"></i>
                          Dashboard
                        </NavLink>
                      </li>

                      <li className="mb-2 border-bottom ">
                        <NavLink
                          to={"/orders"}
                          className={({ isActive }) =>
                            "nav-link" + (isActive ? " active-link" : "")
                          }
                        >
                          <i className="fa-brands fa-jedi-order me-3"></i>
                          Orders
                        </NavLink>
                      </li>

                      <li className="mb-2 border-bottom ">
                        <NavLink
                          to={"/holdings"}
                          className={({ isActive }) =>
                            "nav-link" + (isActive ? " active-link" : "")
                          }
                        >
                          <i className="fa-solid fa-briefcase me-3"></i>
                          Holdings
                        </NavLink>
                      </li>

                      <li className="mb-2 border-bottom ">
                        <NavLink
                          to={"/positions"}
                          className={({ isActive }) =>
                            "nav-link" + (isActive ? " active-link" : "")
                          }
                        >
                          <i className="fa-regular fa-note-sticky me-3"></i>
                          Positions
                        </NavLink>
                      </li>
                      <li className="mb-2 border-bottom ">
                        <NavLink
                          to={"/bids"}
                          className={({ isActive }) =>
                            "nav-link" + (isActive ? " active-link" : "")
                          }
                        >
                          <i className="fa-solid fa-clock me-3"></i>
                          Bids
                        </NavLink>
                      </li>

                      <li className="mb-2 border-bottom ">
                        <NavLink
                          to={"/funds"}
                          className={({ isActive }) =>
                            "nav-link" + (isActive ? " active-link" : "")
                          }
                        >
                          <i className="fa-solid fa-money-check-dollar me-3"></i>
                          Funds
                        </NavLink>
                      </li>

                      <li className="mb-2 border-bottom ">
                        <NavLink
                          to={"/support"}
                          className={({ isActive }) =>
                            "nav-link" + (isActive ? " active-link" : "")
                          }
                        >
                          <i className="fa-solid fa-futbol me-3"></i>
                          Support
                        </NavLink>
                      </li>

                      <li className="mb-2 border-bottom ">
                        <NavLink
                          to={""}
                          className={({ isActive }) =>
                            "nav-link" + (isActive ? " active-link" : "")
                          }
                        >
                          <button
                            className="nav-link btn btn-link p-0"
                            onClick={logout}
                            style={{ cursor: "pointer" }}
                          >
                            <i class="fa-solid fa-arrow-right-from-bracket  me-3"></i>{" "}
                            Logout
                          </button>
                        </NavLink>
                      </li>
                    </ul>
                  </div>
                )}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
