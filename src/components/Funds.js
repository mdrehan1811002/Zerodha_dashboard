import React from "react";

const Funds = () => {
  const commodityDetails = [
    { label: "Available margin", value: "1500.00" },
    { label: "Used margin", value: "500.00" },
    { label: "Available cash", value: "1000.00" },
    { label: "Payin", value: "0.00" },
    { label: "Payout", value: "200.00" },
    { label: "SPAN", value: "300.00" },
    { label: "Delivery margin", value: "100.00" },
    { label: "Exposure", value: "250.00" },
    { label: "Options premium", value: "120.00" },
    { label: "Used margin", value: "500.00" },
  ];

  const equityDetails = [
    { label: "Available margin", value: "0.00" },
    { label: "Used margin", value: "0.00" },
    { label: "Available cash", value: "0.00" },
    { label: "Payin", value: "0.00", borderTop: true },
    { label: "Payout", value: "0.00" },
    { label: "SPAN", value: "0.00" },
    { label: "Delivery margin", value: "0.00" },
    { label: "Exposure", value: "0.00" },
    { label: "Options premium", value: "0.00" },
    { label: "Used margin", value: "0.00" },
    { label: "Collateral (Liquid funds)", value: "0.00", borderTop: true },
    { label: "Collateral (Equity)", value: "0.00" },
    { label: "Total collateral", value: "0.00" },
  ];

  return (
    <div className="container-fluid">
      <div className="d-block d-sm-flex justify-content-end align-items-center gap-2 my-3 ">
        <div className="d-flex align-items-center gap-2 my-2">
          <p className="mb-0 text-muted" style={{ fontSize: "12px" }}>
            Instant, zero-cost fund transfers with{" "}
          </p>
          <img
            src="https://kite.zerodha.com/static/images/UPI.svg"
            style={{ width: "40px", height: "40px", paddingRight: "10px" }}
          />
        </div>
        <button className="btn btn-success px-4 my-2 responsive-width ">
          Add Funds
        </button>
        <button className="btn btn-primary px-4 responsive-width ">
          Withdraw
        </button>
      </div>

      {/* <div className="row gap-1">
        <div className="col-12 col-md-6 px-3 border">
          <div className="d-flex justify-content-between align-items-center">
            <p className="mb-0 fs-5 text-muted fw-semibold">Equity</p>
            <div className="d-flex gap-2">
              <a href="" style={{ fontSize: "10px", color: "blue" }}>
                View statement
              </a>
              <a href="" style={{ fontSize: "10px", color: "blue" }}>
                Help
              </a>
            </div>
          </div>

          <div></div>
        </div>
        <div className="col-12 col-md-6 px-3 border">
          <div className="d-flex justify-content-between align-items-center">
            <p className="mb-0 fs-5 text-muted fw-semibold">Commodity</p>
            <div className="d-flex gap-2">
              <a href="" style={{ fontSize: "10px", color: "blue" }}>
                View statement
              </a>
              <a href="" style={{ fontSize: "10px", color: "blue" }}>
                Help
              </a>
            </div>
          </div>
        </div>
      </div> */}

      <div className="row g-3">
        {/* <div className="col-12 col-md-6">
          <div className="p-2">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <p className="mb-0 fs-5 text-muted fw-semibold">Equity</p>
              <div className="d-flex gap-2">
                <a
                  href="#"
                  className="text-primary"
                  style={{ fontSize: "10px" }}
                >
                  View statement
                </a>
                <a
                  href="#"
                  className="text-primary"
                  style={{ fontSize: "10px" }}
                >
                  Help
                </a>
              </div>
            </div>
          </div>

          <div className="border rounded p-2 ">
            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3">
              <p className="mb-0 fs-6">Available margin</p>
              <h3 className="mb-0 fs-4">0.00</h3>
            </div>
            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3">
              <p className="mb-0 fs-6">Used margin</p>
              <h3 className="mb-0 fs-4">0.00</h3>
            </div>
            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3 ">
              <p className="mb-0 fs-6">Available cash</p>
              <h3 className="mb-0 fs-4">0.00</h3>
            </div>

            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3 border-top">
              <p className="mb-0 " style={{ fontSize: "14px" }}>
                Payin
              </p>
              <h3
                className="mb-0 fs-5"
                style={{ fontSize: "16px", fontWeight: "400" }}
              >
                0.00
              </h3>
            </div>
            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3 ">
              <p className="mb-0 " style={{ fontSize: "14px" }}>
                Payout
              </p>
              <h3
                className="mb-0 fs-5"
                style={{ fontSize: "16px", fontWeight: "400" }}
              >
                0.00
              </h3>
            </div>

            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3 ">
              <p className="mb-0 " style={{ fontSize: "14px" }}>
                SPAN
              </p>
              <h3
                className="mb-0 fs-5"
                style={{ fontSize: "16px", fontWeight: "400" }}
              >
                0.00
              </h3>
            </div>

            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3 ">
              <p className="mb-0 " style={{ fontSize: "14px" }}>
                Delivery margin
              </p>
              <h3
                className="mb-0 fs-5"
                style={{ fontSize: "16px", fontWeight: "400" }}
              >
                0.00
              </h3>
            </div>

            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3 ">
              <p className="mb-0 " style={{ fontSize: "14px" }}>
                Exposure
              </p>
              <h3
                className="mb-0 fs-5"
                style={{ fontSize: "16px", fontWeight: "400" }}
              >
                0.00
              </h3>
            </div>

            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3 ">
              <p className="mb-0 " style={{ fontSize: "14px" }}>
                Options premium
              </p>
              <h3
                className="mb-0 fs-5"
                style={{ fontSize: "16px", fontWeight: "400" }}
              >
                0.00
              </h3>
            </div>

            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3 ">
              <p className="mb-0 " style={{ fontSize: "14px" }}>
                Used margin
              </p>
              <h3
                className="mb-0 fs-5"
                style={{ fontSize: "16px", fontWeight: "400" }}
              >
                0.00
              </h3>
            </div>

            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3 border-top">
              <p className="mb-0 " style={{ fontSize: "14px" }}>
                Collateral (Liquid funds)
              </p>
              <h3
                className="mb-0 fs-5"
                style={{ fontSize: "16px", fontWeight: "400" }}
              >
                0.00
              </h3>
            </div>

            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3 ">
              <p className="mb-0 " style={{ fontSize: "14px" }}>
                Collateral (Equity)
              </p>
              <h3
                className="mb-0 fs-5"
                style={{ fontSize: "16px", fontWeight: "400" }}
              >
                0.00
              </h3>
            </div>

            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3 ">
              <p className="mb-0 " style={{ fontSize: "14px" }}>
                Total collateral
              </p>
              <h3
                className="mb-0 fs-5"
                style={{ fontSize: "16px", fontWeight: "400" }}
              >
                0.00
              </h3>
            </div>
          </div>
        </div> */}

        {/* <div className="col-12 col-md-6">
          <div className="p-2">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <p className="mb-0 fs-5 text-muted fw-semibold">Commodity</p>
              <div className="d-flex gap-2">
                <a
                  href="#"
                  className="text-primary"
                  style={{ fontSize: "10px" }}
                >
                  View statement
                </a>
                <a
                  href="#"
                  className="text-primary"
                  style={{ fontSize: "10px" }}
                >
                  Help
                </a>
              </div>
            </div>
          </div>

          <div className="border rounded p-2 ">
            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3">
              <p className="mb-0 fs-6">Available margin</p>
              <h3 className="mb-0 fs-4">0.00</h3>
            </div>
            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3">
              <p className="mb-0 fs-6">Used margin</p>
              <h3 className="mb-0 fs-4">0.00</h3>
            </div>
            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3 ">
              <p className="mb-0 fs-6">Available cash</p>
              <h3 className="mb-0 fs-4">0.00</h3>
            </div>

            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3 border-top">
              <p className="mb-0 " style={{ fontSize: "14px" }}>
                Payin
              </p>
              <h3
                className="mb-0 fs-5"
                style={{ fontSize: "16px", fontWeight: "400" }}
              >
                0.00
              </h3>
            </div>
            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3 ">
              <p className="mb-0 " style={{ fontSize: "14px" }}>
                Payout
              </p>
              <h3
                className="mb-0 fs-5"
                style={{ fontSize: "16px", fontWeight: "400" }}
              >
                0.00
              </h3>
            </div>

            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3 ">
              <p className="mb-0 " style={{ fontSize: "14px" }}>
                SPAN
              </p>
              <h3
                className="mb-0 fs-5"
                style={{ fontSize: "16px", fontWeight: "400" }}
              >
                0.00
              </h3>
            </div>

            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3 ">
              <p className="mb-0 " style={{ fontSize: "14px" }}>
                Delivery margin
              </p>
              <h3
                className="mb-0 fs-5"
                style={{ fontSize: "16px", fontWeight: "400" }}
              >
                0.00
              </h3>
            </div>

            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3 ">
              <p className="mb-0 " style={{ fontSize: "14px" }}>
                Exposure
              </p>
              <h3
                className="mb-0 fs-5"
                style={{ fontSize: "16px", fontWeight: "400" }}
              >
                0.00
              </h3>
            </div>

            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3 ">
              <p className="mb-0 " style={{ fontSize: "14px" }}>
                Options premium
              </p>
              <h3
                className="mb-0 fs-5"
                style={{ fontSize: "16px", fontWeight: "400" }}
              >
                0.00
              </h3>
            </div>

            <div className="d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3 ">
              <p className="mb-0 " style={{ fontSize: "14px" }}>
                Used margin
              </p>
              <h3
                className="mb-0 fs-5"
                style={{ fontSize: "16px", fontWeight: "400" }}
              >
                0.00
              </h3>
            </div>
          </div>
        </div> */}

        <div className="col-12 col-md-6">
          <div className="p-2">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <p className="mb-0 fs-5 text-muted fw-semibold">Equity</p>
              <div className="d-flex gap-2">
                <a
                  href="#"
                  className="text-primary"
                  style={{ fontSize: "10px" }}
                >
                  View statement
                </a>
                <a
                  href="#"
                  className="text-primary"
                  style={{ fontSize: "10px" }}
                >
                  Help
                </a>
              </div>
            </div>
          </div>

          <div className="border rounded p-2">
            {equityDetails.map((item, index) => {
              const isLarge = index < 3;
              return (
                <div
                  key={index}
                  className={`d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3 ${
                    item.borderTop ? "border-top" : ""
                  }`}
                >
                  <p
                    className={`mb-0 ${isLarge ? "fs-6" : ""}`}
                    style={{ fontSize: "14px" }}
                  >
                    {item.label}
                  </p>
                  <h3
                    className={`mb-0 ${isLarge ? "fs-4" : ""}`}
                    style={{ fontSize: "16px", fontWeight: "400" }}
                  >
                    {item.value}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>

        <div className="col-12 col-md-6">
          <div className="p-2">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <p className="mb-0 fs-5 text-muted fw-semibold">Commodity</p>
              <div className="d-flex gap-2">
                <a
                  href="#"
                  className="text-primary"
                  style={{ fontSize: "10px" }}
                >
                  View statement
                </a>
                <a
                  href="#"
                  className="text-primary"
                  style={{ fontSize: "10px" }}
                >
                  Help
                </a>
              </div>
            </div>
          </div>

          <div className="border rounded p-2">
            {commodityDetails.map((item, index) => {
              const isLarge = index < 3;
              return (
                <div
                  key={index}
                  className={`d-flex justify-content-between align-items-center h-100 w-100 row-hover p-3 ${
                    item.label === "Payin" ? "border-top" : ""
                  }`}
                >
                  <p
                    className={`mb-0 ${isLarge ? "fs-6" : ""}`}
                    style={{ fontSize: "14px" }}
                  >
                    {item.label}
                  </p>
                  <h3
                    className={`mb-0 ${isLarge ? "fs-4" : "fs-5"}`}
                    style={{ fontSize: "16px", fontWeight: "400" }}
                  >
                    {item.value}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Funds;
