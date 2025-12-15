import React from "react";

const Ipo = () => {
  const tableData = [
    {
      name: "ANTHEM",
      company: "Anthem Biosciences",
      date: "14th — 16th Jul",
      price: "540 - 570",
      amount: "14940",
      qty: "166",
      mobilePrice: "₹85 - ₹90",
    },

    {
      name: "ANTHEM",
      company: "Anthem Biosciences",
      date: "14th — 16th Jul",
      price: "540 - 570",
      amount: "14940",
      qty: "166",
      mobilePrice: "₹85 - ₹90",
    },
    {
      name: "ANTHEM",
      company: "Anthem Biosciences",
      date: "14th — 16th Jul",
      price: "540 - 570",
      amount: "14940",
      qty: "166",
      mobilePrice: "₹85 - ₹90",
    },
    {
      name: "ANTHEM",
      company: "Anthem Biosciences",
      date: "14th — 16th Jul",
      price: "540 - 570",
      amount: "14940",
      qty: "166",
      mobilePrice: "₹85 - ₹90",
    },
    {
      name: "ANTHEM",
      company: "Anthem Biosciences",
      date: "14th — 16th Jul",
      price: "540 - 570",
      amount: "14940",
      qty: "166",
      mobilePrice: "₹85 - ₹90",
    },
    {
      name: "ANTHEM",
      company: "Anthem Biosciences",
      date: "14th — 16th Jul",
      price: "540 - 570",
      amount: "14940",
      qty: "166",
      mobilePrice: "₹85 - ₹90",
    },
    {
      name: "ANTHEM",
      company: "Anthem Biosciences",
      date: "14th — 16th Jul",
      price: "540 - 570",
      amount: "14940",
      qty: "166",
      mobilePrice: "₹85 - ₹90",
    },
    {
      name: "ANTHEM",
      company: "Anthem Biosciences",
      date: "14th — 16th Jul",
      price: "540 - 570",
      amount: "14940",
      qty: "166",
      mobilePrice: "₹85 - ₹90",
    },
    {
      name: "ANTHEM",
      company: "Anthem Biosciences",
      date: "14th — 16th Jul",
      price: "540 - 570",
      amount: "14940",
      qty: "166",
      mobilePrice: "₹85 - ₹90",
    },
    {
      name: "ANTHEM",
      company: "Anthem Biosciences",
      date: "14th — 16th Jul",
      price: "540 - 570",
      amount: "14940",
      qty: "166",
      mobilePrice: "₹85 - ₹90",
    },
    {
      name: "ANTHEM",
      company: "Anthem Biosciences",
      date: "14th — 16th Jul",
      price: "540 - 570",
      amount: "14940",
      qty: "166",
      mobilePrice: "₹85 - ₹90",
    },
    {
      name: "ANTHEM",
      company: "Anthem Biosciences",
      date: "14th — 16th Jul",
      price: "540 - 570",
      amount: "14940",
      qty: "166",
      mobilePrice: "₹85 - ₹90",
    },
    {
      name: "ANTHEM",
      company: "Anthem Biosciences",
      date: "14th — 16th Jul",
      price: "540 - 570",
      amount: "14940",
      qty: "166",
      mobilePrice: "₹85 - ₹90",
    },
    // Add more items if needed
    {
      name: "ANTHEM",
      company: "Anthem Biosciences",
      date: "14th — 16th Jul",
      price: "540 - 570",
      amount: "14940",
      qty: "166",
      mobilePrice: "₹85 - ₹90",
    },
    {
      name: "ANTHEM",
      company: "Anthem Biosciences",
      date: "14th — 16th Jul",
      price: "540 - 570",
      amount: "14940",
      qty: "166",
      mobilePrice: "₹85 - ₹90",
    },
    {
      name: "ANTHEM",
      company: "Anthem Biosciences",
      date: "14th — 16th Jul",
      price: "540 - 570",
      amount: "14940",
      qty: "166",
      mobilePrice: "₹85 - ₹90",
    },
  ];

  return (
    <div className="container-fluid ">
      <div className="d-flex justify-content-between align-items-center my-4 ">
        <h4 style={{ fontWeight: "400" }}>IPOs ({tableData.length})</h4>
        <div className="d-flex align-items-center border rounded d-lg-block d-none">
          <i className="fa-solid fa-magnifying-glass mx-4 p-2"></i>
          <input
            type="text"
            className=" p-2"
            placeholder="Search IPOs"
            style={{ border: "none", outline: "none" }}
          />
        </div>
      </div>

      <div className="row order-gtt text-center">
        <div className="col-12 ">
          <table className="table">
            <thead>
              <tr className="border-top ">
                <th scope="col" style={{ width: "35%" }}>
                  <div className="d-flex justify-content-between align-items-center  helloup">
                    <p className="mb-0">Instrument</p>
                    <p className="mb-0 d-none show-hover">
                      <i className="fa-solid fa-angle-down"></i>
                    </p>
                  </div>
                </th>
                <th
                  scope="col"
                  style={{ width: "18%" }}
                  className="d-none d-lg-table-cell"
                >
                  <div className="d-flex justify-content-between align-items-center  helloup">
                    <p className="mb-0">Date</p>
                    <p className="mb-0 d-none show-hover">
                      <i className="fa-solid fa-angle-down"></i>
                    </p>
                  </div>
                </th>
                <th
                  scope="col "
                  className="border-end d-none d-lg-table-cell"
                  style={{ width: "13%" }}
                >
                  <div className="d-flex justify-content-between align-items-center  helloup">
                    <p className="mb-0">Price (₹)</p>
                    <p className="mb-0 d-none show-hover">
                      <i className="fa-solid fa-angle-up"></i>
                    </p>
                  </div>
                </th>
                <th scope="col" className="helloup" style={{ width: "20%" }}>
                  <div className="d-flex justify-content-start align-items-center  helloup">
                    <p className="mb-0 d-none show-hover">
                      <i className="fa-solid fa-angle-up"></i>
                    </p>
                    <p className="mb-0 mx-3">Min. amount (₹) </p>
                  </div>
                </th>
                <th
                  scope="col"
                  style={{ width: "14%" }}
                  className="d-none d-lg-table-cell"
                ></th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((item, index) => (
                <tr className="table-row-hover" key={index}>
                  <td>
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <p className="mb-0">{item.name}</p>
                        <span>{item.company}</span>
                        <p className="d-block d-lg-none">{item.date}</p>
                      </div>
                      <div>
                        <i className="fa-solid fa-angle-down d-none hover-icon"></i>
                      </div>
                    </div>
                  </td>
                  <td className="d-none d-lg-table-cell">{item.date}</td>
                  <td className="border-end d-none d-lg-table-cell">
                    {item.price}
                  </td>
                  <td>
                    <p className="mb-0 d-none d-lg-block">{item.amount}</p>
                    <span className="d-none d-lg-block">{item.qty} Qty.</span>
                    <p className="mb-0 d-block d-lg-none text-end">
                      {item.mobilePrice}
                    </p>
                    <span className="d-block d-lg-none text-end">
                      Lot size: {item.qty}
                    </span>
                    <div className="w-100 text-end d-block d-lg-none">
                      <button className="btn btn-primary py-1 my-2">
                        Apply
                      </button>
                    </div>
                  </td>
                  <td className="d-none d-lg-table-cell">
                    <button className="btn btn-primary">Apply</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a href="">Don't see an IPO here? View upcoming →</a>
      </div>

      <div className="row my-5 order-gtt">
        <div className="col-12  text-center ">
          <img
            src="https://kite.zerodha.com/static/images/illustrations/ipo-applications.svg"
            className="w-25 mx-auto d-block "
          />
          <p className="fs-6  text-muted">
            There are no active IPO applications.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Ipo;
