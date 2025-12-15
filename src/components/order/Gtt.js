import React from "react";

const Gtt = () => {
  return (
    <div className="container order-gtt">
      <div className="row">
        <div className="col-12  text-center  my-5">
          <img
            src="https://kite.zerodha.com/static/images/illustrations/gtt.svg"
            className="w-25 mx-auto d-block "
          />
          <p className="fs-6 py-3  text-muted">
            You have not created any triggers. <a href="">Learn more</a> about
            setting <br /> automatic stoploss and target orders for your
            holdings.
          </p>
          <button className="btn btn-primary py-2 px-4 my-3">New GTT</button>
        </div>
      </div>
    </div>
  );
};

export default Gtt;
