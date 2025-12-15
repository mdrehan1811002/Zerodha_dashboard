import React from "react";

const Alert = () => {
  return (
    <div className="container order-gtt">
      <div className="row">
        <div className="col-12  text-center  my-5">
          <img
            src="https://kite.zerodha.com/static/images/illustrations/alert.svg"
            className="w-25 mx-auto d-block "
          />
          <p className="fs-6  text-muted">You haven't created any alerts.</p>
          <button className="btn btn-primary py-2 px-4 my-3">
            Create new alert
          </button>
        </div>
      </div>
    </div>
  );
};

export default Alert;
