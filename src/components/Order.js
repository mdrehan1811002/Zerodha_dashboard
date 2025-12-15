import React from "react";

import OrderTopBar from "./order/OrderTopBar";
import { Outlet } from "react-router-dom";

const Order = () => {
  return (
    <>
      <OrderTopBar />
      <Outlet />
    </>
  );
};

export default Order;
