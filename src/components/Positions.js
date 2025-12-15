import React, { useState, useEffect } from "react";
import "./holding/style.css";
// import { positions } from "../data/data";
import axios from "axios";

const Positions = () => {
  const [allPositions, setAllPositions] = useState([]);
  const apiUrl = process.env.REACT_APP_API_URL;
  useEffect(() => {
    axios.get(`${apiUrl}/allPositions`).then((res) => {
      setAllPositions(res.data);
      console.log(res.data);
    });
  }, []);

  return (
    <div className="container order-gtt">
      <div>
        <h3 className="title">Positions ({allPositions.length})</h3>

        <div className="order-table">
          <table className="table">
            <tr>
              <th>Product</th>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>avg.</th>
              <th>LTP</th>
              <th>P&L</th>
              <th>Chg.</th>
            </tr>

            {allPositions.map((stock, index) => {
              const curValue = stock.price * stock.quantity;
              const isProfit =
                curValue - stock.avragePrice * stock.quantity >= 0.0;
              const profClass = isProfit ? "profit" : "loss";
              const dayClass = stock.isLoss ? "loss" : "profit";

              return (
                <tr key={index}>
                  <td>{stock.product}</td>
                  <td>{stock.name}</td>
                  <td>{stock.quantity}</td>
                  <td>{stock.avragePrice.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td className={profClass}>
                    {(curValue - stock.avragePrice * stock.quantity).toFixed(2)}
                  </td>
                  <td className={dayClass}>{stock.day}</td>
                </tr>
              );
            })}
          </table>
        </div>
      </div>

      {allPositions.length === 0 && (
        <div className="row my-5">
          <div className="col-12  text-center  ">
            <img
              src="https://kite.zerodha.com/static/images/illustrations/positions.svg"
              className="w-25 mx-auto d-block "
            />
            <p>You don't have any positions yet</p>
            <p></p>
            <button className="btn btn-primary py-2 px-4 my-3">
              Start investing
            </button>{" "}
            <br />
            <a href="">Analytics</a>
          </div>
        </div>
      )}
    </div>
  );
};

export default Positions;
