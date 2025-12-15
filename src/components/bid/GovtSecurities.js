import React from "react";

const GovtSecurities = () => {
  return (
    <div className="row my-5 order-gtt">
      <div className="col-12  text-center ">
        <img
          src="https://kite.zerodha.com/static/images/illustrations/orderbook.svg"
          className="w-25 mx-auto d-block "
        />
        <p className="fs-6  text-muted">
          No securities available for bidding currently.{" "}
          <a href=""> Learn more.</a>
        </p>
      </div>
    </div>
  );
};

export default GovtSecurities;
