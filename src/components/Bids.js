import React from "react";
import BidTopBar from "./bid/BidTopBar";
import { Outlet } from "react-router-dom";

const Bids = () => {
  return (
    <>
      <BidTopBar />
      <Outlet />
    </>
  );
};

export default Bids;
