import React from "react";

const MutualFund = () => {
  return (
    <div className="container order-gtt">
      <h1 className="fs-3 my-4" style={{ fontWeight: "300" }}>
        Holdings
      </h1>
      <div className="row my-5">
        <div className="col-12  text-center ">
          <img
            src="https://kite.zerodha.com/static/images/illustrations/coin-holdings.png"
            className="w-25 mx-auto d-block "
          />
          <p className="fs-6  text-muted my-3">
            Start investing in commission-free direct mutual funds.
          </p>
          <button className="btn btn-primary py-2 px-4 my-3">Open Coin</button>
        </div>
      </div>
    </div>
  );
};

export default MutualFund;
