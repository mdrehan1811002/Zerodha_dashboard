import React from "react";
import { NavLink, useLocation } from "react-router-dom";
const HoldingTopBar = () => {
  let location = useLocation();
  return (
    <div
      className="w-100 shadow-sm border-bottom bg-white  "
      style={{
        height: "60px",
        width: "100%",
      }}
    >
      <ul className="nav link-border">
        <li className="nav-item py-2">
          <NavLink
            to={"/holdings/all"}
            href=""
            className={({ isActive }) =>
              "nav-link" +
              (isActive || location.pathname === "/" ? " active-link1 " : "")
            }
          >
            All
          </NavLink>
        </li>
        <li className="nav-item py-2">
          <NavLink
            to={"/holdings/equity"}
            href=""
            className={({ isActive }) =>
              "nav-link" + (isActive ? " active-link1" : "")
            }
          >
            Equity
          </NavLink>
        </li>
        <li className="nav-item py-2">
          <NavLink
            to={"/holdings/mutualfund"}
            href=""
            className={({ isActive }) =>
              "nav-link" + (isActive ? " active-link1" : "")
            }
          >
            Mutual funds
          </NavLink>
        </li>
        <li className="nav-item py-2">
          <NavLink
            to={"/holdings/holding"}
            href=""
            className={({ isActive }) =>
              "nav-link" + (isActive ? " active-link1" : "")
            }
          >
            Holding
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default HoldingTopBar;
