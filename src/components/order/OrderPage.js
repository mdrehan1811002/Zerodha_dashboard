import axios from "axios";
import React, { useState, useEffect } from "react";

const OrderPage = () => {
  const [orders, setOrders] = useState([]);
  const apiUrl = process.env.REACT_APP_API_URL;

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      console.error("Token not found in localStorage");
      return;
    }

    axios
      .get(`${apiUrl}/orders`, {
        headers: { Authorization: `Bearer ${token}` }, // 👈 only token
      })
      .then((res) => {
        console.log("Orders fetched:", res.data);
        setOrders(res.data);
      })
      .catch((err) => {
        console.error("Error fetching orders:", err);
      });
  }, [apiUrl]);
  return (
    <div className="container order-gtt">
      <div className="row justify-content-center mt-4">
        <div className="col-12 col-md-8">
          {orders.map((order) => (
            <div
              key={order._id}
              className="order-card shadow-sm p-3 mb-4 rounded d-flex justify-content-between align-items-center flex-wrap"
            >
              <div className="order-info">
                <h5 className="order-name">{order.name}</h5>
                <p className="order-id text-muted">Order_Id:#{order._id}</p>
                <small className="order-date text-muted">
                  {new Date(order.createdAt).toLocaleString()}
                </small>
              </div>
              <div className="text-end order-details mt-2 mt-md-0">
                <p>
                  <strong>Price:</strong>{" "}
                  <span className="price">₹{order.price}</span>
                </p>
                <p>
                  <strong>Quantity:</strong> {order.quantity}
                </p>
                <p>
                  <strong>Mode:</strong>{" "}
                  <span className={`mode-badge ${order.mode.toLowerCase()}`}>
                    {order.mode}
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {orders.length === 0 && (
        <div className="row">
          <div className="col-12  text-center  mt-4">
            <img
              src="https://kite.zerodha.com/static/images/illustrations/orderbook.svg"
              className="w-25 mx-auto d-block "
            />
            <p className=" text-muted">You haven't placed any orders today</p>
            <button className="btn btn-primary py-2 px-4 my-3">
              Start investing
            </button>
            <br />
            <a href="">View history</a>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderPage;
