import React from "react";
import { Outlet } from "react-router-dom";
import HoldingTopBar from "./holding/HoldingTopBar";

const Holdings = () => {
  return (
    <>
      <HoldingTopBar />
      <Outlet />
    </>
  );
};

export default Holdings;
