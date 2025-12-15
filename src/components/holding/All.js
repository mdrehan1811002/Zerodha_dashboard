import React from "react";

const All = () => {
  return (
    <div className="container order-gtt">
      <h1 className="fs-3 my-4" style={{ fontWeight: "300" }}>
        Holdings
      </h1>
      <div className="row">
        <div className="col-12  text-center ">
          <img
            src="https://kite.zerodha.com/static/images/illustrations/holdings.svg"
            className="w-25 mx-auto d-block "
          />
          <p className="fs-6  text-muted">
            You don't have any stocks in your DEMAT yet. Get started <br />
            with absolutely free equity investments.
          </p>
          <button className="btn btn-primary py-2 px-4 my-3">New basket</button>
          <br />
          <a href="">Analytics</a>
        </div>
      </div>
    </div>
  );
};

export default All;
