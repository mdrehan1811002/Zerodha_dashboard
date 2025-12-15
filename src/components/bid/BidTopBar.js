import React from "react";
import { NavLink, useLocation } from "react-router-dom";
const BidTopBar = () => {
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
            to={"/bids/ipo"}
            href=""
            className={({ isActive }) =>
              "nav-link" +
              (isActive || location.pathname === "/" ? " active-link1 " : "")
            }
          >
            IPO
          </NavLink>
        </li>
        <li className="nav-item py-2">
          <NavLink
            to={"/bids/gsecs"}
            href=""
            className={({ isActive }) =>
              "nav-link" + (isActive ? " active-link1" : "")
            }
          >
            Govt. securities
          </NavLink>
        </li>
        <li className="nav-item py-2">
          <NavLink
            to={"/bids/auctions"}
            href=""
            className={({ isActive }) =>
              "nav-link" + (isActive ? " active-link1" : "")
            }
          >
            Auctions
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default BidTopBar;
