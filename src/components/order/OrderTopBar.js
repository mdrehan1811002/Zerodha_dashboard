import React from "react";
import { NavLink, useLocation } from "react-router-dom";

const OrderTopBar = () => {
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
            to={"/orders"}
            href=""
            className={({ isActive }) =>
              "nav-link" +
              (isActive || location.pathname === "/" ? " active-link1 " : "")
            }
          >
            Orders
          </NavLink>
        </li>
        <li className="nav-item py-2">
          <NavLink
            to={"/orders/gtts"}
            href=""
            className={({ isActive }) =>
              "nav-link" + (isActive ? " active-link1" : "")
            }
          >
            GTT
          </NavLink>
        </li>
        <li className="nav-item py-2">
          <NavLink
            to={"/orders/baskets"}
            href=""
            className={({ isActive }) =>
              "nav-link" + (isActive ? " active-link1" : "")
            }
          >
            Baskets
          </NavLink>
        </li>
        <li className="nav-item py-2">
          <NavLink
            to={"/orders/sips"}
            href=""
            className={({ isActive }) =>
              "nav-link" + (isActive ? " active-link1" : "")
            }
          >
            SIP
          </NavLink>
        </li>
        <li className="nav-item py-2">
          <NavLink
            to={"/orders/alerts"}
            className={({ isActive }) =>
              "nav-link" + (isActive ? " active-link1" : "")
            }
          >
            Alerts
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default OrderTopBar;
