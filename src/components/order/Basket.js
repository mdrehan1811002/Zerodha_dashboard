import React from "react";

const Basket = () => {
  return (
    <div className="container order-gtt">
      <div className="row">
        <div className="col-12  text-center  my-5">
          <img
            src="https://kite.zerodha.com/static/images/illustrations/basket.svg"
            className="w-25 mx-auto d-block "
          />
          <p className="fs-6  text-muted">You haven't created any baskets.</p>
          <button className="btn btn-primary py-2 px-4 my-3">New basket</button>
        </div>
      </div>
    </div>
  );
};

export default Basket;
