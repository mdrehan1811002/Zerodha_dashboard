import React, { useState, useEffect } from "react";
import axios from "axios";
// import BuyStock from "./BuyStock";
import { useNavigate, Outlet } from "react-router-dom";

const Watchlist = () => {
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState(1);
  const pages = [1, 2, 3, 4, 5, 6, 7];
  const apiUrl = process.env.REACT_APP_API_URL;
  // show all watchlist data
  const [allWatchlist, setAllWatchlist] = useState([]);
  // const [showBuyStock, setShowBuyStock] = useState(false);

  useEffect(() => {
    axios
      .get(`${apiUrl}/allWatchlist`)
      .then((res) => {
        setAllWatchlist(res.data);
      })
      .catch((err) => {
        console.error("Error fetching watchlist:", err);
      });
  }, []);

  const actionIcons = [
    "B",
    "S",
    "square-poll-horizontal",
    "arrow-up",
    "trash",
    "ellipsis",
  ];
  const headerIcons = [
    "angle-up",
    "expand",
    "pen-to-square",
    "ellipsis-vertical",
  ];

  const [randomList, setRandomList] = useState([]);

  const shuffleList = () => {
    const shuffled = [...allWatchlist]
      .sort(() => Math.random() - 0.5)
      .slice(0, 6);
    setRandomList(shuffled);
  };

  useEffect(() => {
    // Pehli baar render pe run karo
    shuffleList();

    // Har 10 minute (600000 ms) me run karo
    const interval = setInterval(() => {
      shuffleList();
    }, 600000);

    // Cleanup
    return () => clearInterval(interval);
  }, [allWatchlist]);

  // Conditional rendering after hooks
  if (allWatchlist.length === 0) {
    return (
      <div className="loadingStyle">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="watchlist-container ">
      <div
        className="d-flex justify-content-between align-items-center  "
        style={{
          marginBottom: "10px",
          marginTop: "15px",
          width: "100%",
          border: "1px solid #ccc",
          borderRadius: "4px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          fontSize: "16px",
        }}
      >
        <p className="mb-0" style={{ paddingLeft: "10px" }}>
          <i className="fa-solid fa-magnifying-glass"></i>
        </p>
        <input
          type="search"
          placeholder="Search eg: infy bse, nifty fut, index fund, etc
"
          style={{
            width: "50%",
            padding: "10px",
            border: "none",
            outline: "none",
          }}
        />
        <p
          className="mb-0"
          style={{
            paddingRight: "10px",
            fontSize: "13px",
            backgroundColor: "#f4f4f4ff",
            borderRadius: "4px",
            cursor: "pointer",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          Ctrl + K
        </p>
        <p className="mb-0">|</p>
        <p className="mb-0" style={{ paddingRight: "10px", fontSize: "14px" }}>
          <i className="fa-solid fa-filter"></i>
        </p>
      </div>

      <div className="row">
        <div className="col-6 ">
          <p className=" " style={{ fontSize: "12px", color: "gray" }}>
            Watchlist 1 (6 / {allWatchlist.length})
          </p>
        </div>
        <div className="col-6 text-end">
          <a href="#" className="text-decoration-none">
            <p className=" " style={{ fontSize: "12px", color: "gray" }}>
              <i className="fa-solid fa-plus" style={{ fontSize: "12px" }}></i>{" "}
              New group
            </p>
          </a>
        </div>
      </div>

      {/* <div className="border border-1 border-secondary rounded-2">
        <div
          className="row border-bottom   watchlistrow"
          style={{ margin: "10px 0px" }}
        >
          <div className="col-6 d-flex align-items-center justify-content-start">
            <p
              className="mb-0 py-1 "
              style={{ fontSize: "12px", fontWeight: "500" }}
            >
              Default (5)
            </p>
          </div>
          <div
            className="col-6  d-flex align-items-center justify-content-end "
            style={{ fontSize: "12px" }}
          >
            <ul className="nav  icon-list3 text-end">
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-4">
                  <i className="fa-solid fa-angle-up"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-4">
                  <i className="fa-solid fa-expand"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-4">
                  <i className="fa-solid fa-pen-to-square"></i>
                </a>
              </li>
              <li>
                {" "}
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-4">
                  {" "}
                  <i className="fa-solid fa-ellipsis-vertical"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="row border-bottom   watchlistrow"
          style={{ margin: "10px 0px" }}
        >
          <div className="col-3 d-flex align-items-center justify-content-start">
            <p
              className="mb-0 py-1 "
              style={{ fontSize: "12px", fontWeight: "500" }}
            >
              INFY EVENT
            </p>
          </div>
          <div
            className="col-9  d-flex align-items-center justify-content-end "
            style={{ fontSize: "12px" }}
          >
            <ul className="nav  icon-list1 text-end">
              <li>
                <a href="" className="nav-link m-0   me-1 me-sm-2">
                  B
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 me-1 me-sm-2">
                  S
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 me-1 me-sm-2">
                  <i className="fa-solid fa-square-poll-horizontal"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0  me-1 me-sm-2">
                  <i className="fa-solid fa-arrow-up"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0  me-1 me-sm-2">
                  <i className="fa-solid fa-trash"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0  me-1 me-sm-2">
                  <i className="fa-solid fa-ellipsis"></i>
                </a>
              </li>
            </ul>

            <ul className="nav icon-list2 text-end">
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-2">
                  -13.40
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-2">
                  -0.85%
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-2">
                  <i className="fa-solid fa-angle-down"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-2">
                  1570.90
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="row border-bottom   watchlistrow"
          style={{ margin: "10px 0px" }}
        >
          <div className="col-3 d-flex align-items-center justify-content-start">
            <p
              className="mb-0 py-1 "
              style={{ fontSize: "12px", fontWeight: "500" }}
            >
              TCS BSE
            </p>
          </div>
          <div
            className="col-9  d-flex align-items-center justify-content-end "
            style={{ fontSize: "12px" }}
          >
            <ul className="nav  icon-list1 text-end">
              <li>
                <a href="" className="nav-link m-0   me-1 me-sm-2">
                  B
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 me-1 me-sm-2">
                  S
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 me-1 me-sm-2">
                  <i className="fa-solid fa-square-poll-horizontal"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0  me-1 me-sm-2">
                  <i className="fa-solid fa-arrow-up"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0  me-1 me-sm-2">
                  <i className="fa-solid fa-trash"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0  me-1 me-sm-2">
                  <i className="fa-solid fa-ellipsis"></i>
                </a>
              </li>
            </ul>

            <ul className="nav icon-list2 text-end">
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-2">
                  -13.40
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-2">
                  -0.85%
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-2">
                  <i className="fa-solid fa-angle-down"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-2">
                  1570.90
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="row border-bottom   watchlistrow"
          style={{ margin: "10px 0px" }}
        >
          <div className="col-3 d-flex align-items-center justify-content-start">
            <p
              className="mb-0 py-1 "
              style={{ fontSize: "12px", fontWeight: "500" }}
            >
              ONGC
            </p>
          </div>
          <div
            className="col-9  d-flex align-items-center justify-content-end "
            style={{ fontSize: "12px" }}
          >
            <ul className="nav  icon-list1 text-end">
              <li>
                <a href="" className="nav-link m-0   me-1 me-sm-2">
                  B
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 me-1 me-sm-2">
                  S
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 me-1 me-sm-2">
                  <i className="fa-solid fa-square-poll-horizontal"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0  me-1 me-sm-2">
                  <i className="fa-solid fa-arrow-up"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0  me-1 me-sm-2">
                  <i className="fa-solid fa-trash"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0  me-1 me-sm-2">
                  <i className="fa-solid fa-ellipsis"></i>
                </a>
              </li>
            </ul>

            <ul className="nav icon-list2 text-end">
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-2">
                  -13.40
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-2">
                  -0.85%
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-2">
                  <i className="fa-solid fa-angle-down"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-2">
                  1570.90
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="row border-bottom   watchlistrow"
          style={{ margin: "10px 0px" }}
        >
          <div className="col-3 d-flex align-items-center justify-content-start">
            <p
              className="mb-0 py-1 "
              style={{ fontSize: "12px", fontWeight: "500" }}
            >
              HINDUNILVR BSE
            </p>
          </div>
          <div
            className="col-9  d-flex align-items-center justify-content-end "
            style={{ fontSize: "12px" }}
          >
            <ul className="nav  icon-list1 text-end">
              <li>
                <a href="" className="nav-link m-0   me-1 me-sm-2">
                  B
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 me-1 me-sm-2">
                  S
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 me-1 me-sm-2">
                  <i className="fa-solid fa-square-poll-horizontal"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0  me-1 me-sm-2">
                  <i className="fa-solid fa-arrow-up"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0  me-1 me-sm-2">
                  <i className="fa-solid fa-trash"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0  me-1 me-sm-2">
                  <i className="fa-solid fa-ellipsis"></i>
                </a>
              </li>
            </ul>

            <ul className="nav icon-list2 text-end">
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-2">
                  -13.40
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-2">
                  -0.85%
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-2">
                  <i className="fa-solid fa-angle-down"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-2">
                  1570.90
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="row    watchlistrow" style={{ margin: "10px 0px" }}>
          <div className="col-3 d-flex align-items-center justify-content-start">
            <p
              className="mb-0 py-1 "
              style={{ fontSize: "12px", fontWeight: "500" }}
            >
              GOLDBEES
            </p>
          </div>
          <div
            className="col-9  d-flex align-items-center justify-content-end "
            style={{ fontSize: "12px" }}
          >
            <ul className="nav  icon-list1 text-end">
              <li>
                <a href="" className="nav-link m-0   me-1 me-sm-2">
                  B
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 me-1 me-sm-2">
                  S
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 me-1 me-sm-2">
                  <i className="fa-solid fa-square-poll-horizontal"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0  me-1 me-sm-2">
                  <i className="fa-solid fa-arrow-up"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0  me-1 me-sm-2">
                  <i className="fa-solid fa-trash"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0  me-1 me-sm-2">
                  <i className="fa-solid fa-ellipsis"></i>
                </a>
              </li>
            </ul>

            <ul className="nav icon-list2 text-end">
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-2">
                  -13.40
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-2">
                  -0.85%
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-2">
                  <i className="fa-solid fa-angle-down"></i>
                </a>
              </li>
              <li>
                <a href="" className="nav-link m-0 p-0 me-2 me-sm-2">
                  1570.90
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div> */}

      <div className="border border-1 border-secondary rounded-2  watchlist-cont">
        {/* Header row */}
        <div
          className="row border-bottom watchlistrow"
          style={{ margin: "10px 0px" }}
        >
          <div className="col-6 d-flex align-items-center justify-content-start">
            <p
              className="mb-0 py-1"
              style={{ fontSize: "12px", fontWeight: "500" }}
            >
              Default ({allWatchlist.length})
            </p>
          </div>
          <div
            className="col-6 d-flex align-items-center justify-content-end"
            style={{ fontSize: "12px" }}
          >
            <ul className="nav icon-list3 text-end">
              {headerIcons.map((icon, i) => (
                <li key={i}>
                  <a href="#" className="nav-link m-0 p-0 me-2 me-sm-4">
                    <i className={`fa-solid fa-${icon}`}></i>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Watchlist rows */}
        {randomList.map((item, idx) => {
          const percentNum = parseFloat(item.percent);

          // condition check
          const isDown = percentNum < 0;
          const icon = isDown ? "angle-down" : "angle-up";
          const color = isDown ? "red" : "green";
          return (
            <div
              key={idx}
              className="row border-bottom watchlistrow"
              style={{ margin: "10px 0px" }}
            >
              <div className="col-3 d-flex align-items-center justify-content-start">
                <p
                  className={`mb-0 py-1 ${color}`}
                  style={{ fontSize: "12px", fontWeight: "500", color }}
                >
                  {item.name}
                </p>
              </div>
              <div
                className="col-9 d-flex align-items-center justify-content-end"
                style={{ fontSize: "12px" }}
              >
                <ul className="nav icon-list1 text-end mb-2">
                  {actionIcons.map((icon, i) => (
                    <li key={i}>
                      <button
                        className="nav-link m-0 me-1 me-sm-1 py-1 px-2  style-button"
                        onClick={(e) => {
                          if (icon === "B") {
                            // Buy ke liye
                            navigate(`/buy/${item.id || item._id}`);
                          } else if (icon === "S") {
                            // Sell ke liye
                            navigate(`/sell/${item.id || item._id}`);
                          }
                        }}
                      >
                        {icon === "B" || icon === "S" ? (
                          icon
                        ) : (
                          <i className={`fa-solid fa-${icon}`}></i>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
                <ul className="nav icon-list2 text-end">
                  <li>
                    <a
                      href="#"
                      className="nav-link m-0 p-0 me-2 me-sm-2"
                      style={{ color }}
                    >
                      {item.percent}
                    </a>
                  </li>

                  <li>
                    <a href="#" className="nav-link m-0 p-0 me-2 me-sm-2">
                      <i
                        className={`fa-solid fa-${icon}`}
                        style={{ color }}
                      ></i>
                    </a>
                  </li>

                  <li>
                    <a
                      href="#"
                      className="nav-link m-0 p-0 me-2 me-sm-2"
                      style={{ color }}
                    >
                      {item.price}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      <div className="row">
        <div
          className="col-lg-4 mb-0 position-fixed bottom-0 bg-white border-end border-top"
          style={{ height: "60px" }}
        >
          <div className="d-flex justify-content-between align-items-center h-100">
            <ul className="nav nav-pills justify-content-start align-items-center h-100">
              {pages.map((page) => (
                <li
                  className="nav-item h-100 d-flex align-items-center px-2"
                  key={page}
                >
                  {activePage === page && <div className="active-border"></div>}
                  <a
                    href="#"
                    className="nav-link text-decoration-none px-3"
                    style={{
                      color: activePage === page ? "orange" : "black",
                      zIndex: 1,
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      setActivePage(page);
                    }}
                  >
                    {page}
                  </a>
                </li>
              ))}
            </ul>

            <div className="d-flex align-items-center">
              <a href="#" className="text-decoration-none">
                <i className="fa-solid fa-pager"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* <BuyStock
        selectedStock={selectedStock}
        onClose={() => Navigate("/watchlist")} // close pe stocks page par wapas jaye
      /> */}

      {/* {showBuyStock && selectedStock && (
        <BuyStock
          selectedStock={selectedStock}
          onClose={() => setShowBuyStock(false)}
        />
      )} */}
      <Outlet />
    </div>
  );
};

export default Watchlist;
