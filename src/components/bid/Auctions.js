import React from "react";

const Auctions = () => {
  return (
    <div className="row my-5 order-gtt">
      <div className="col-12  text-center ">
        <img
          src="https://kite.zerodha.com/static/images/illustrations/alert.svg"
          className="w-25 mx-auto d-block "
        />
        <p className="fs-6  text-muted">
          There are no stocks for auctions yet. <br />
          The auction market opens at 2.30 PM. Stocks eligible to be <br /> sold
          in the auction will be listed here.
          <a href=""> Read more.</a>
        </p>
      </div>
    </div>
  );
};

export default Auctions;
