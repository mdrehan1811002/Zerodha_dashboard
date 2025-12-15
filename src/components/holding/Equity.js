// import React from "react";
// import { useState } from "react";

// const Equity = () => {
//   let [open, setOpen] = useState("equity");

//   const toggleDropdown = (type) => {
//     setOpen(type);
//   };

//   const contentMap = {
//     equity: {
//       message:
//         "You don't have any stocks in your DEMAT yet. Get started with absolutely free equity investments.",
//       buttonText: "Get started",
//       linkText: "Analytics",
//       image:
//         "https://kite.zerodha.com/static/images/illustrations/holdings.svg",
//     },
//     mtf: {
//       message: "You don't have any MTF holdings in your DEMAT yet.",
//       buttonText: "Get started",
//       linkText: "Analytics",
//       image:
//         "https://kite.zerodha.com/static/images/illustrations/holdings.svg",
//     },
//     kite: {
//       message: "",
//       buttonText: "Get started",
//       linkText: "Analytics",
//       image:
//         "https://kite.zerodha.com/static/images/illustrations/holdings.svg",
//     },
//     smallcase: {
//       message: "You don't have any smallcases.",
//       buttonText: "Smallcase",
//       linkText: "",
//       image:
//         "https://kite.zerodha.com/static/images/illustrations/holdings.svg",
//     },
//   };

//   return (
//     <div className="container order-gtt">
//       <div className="d-flex justify-content-start align-items-center my-4">
//         <p className="fs-3  mx-3" style={{ fontWeight: "300" }}>
//           Holdings
//         </p>
//         <div className="btn-group">
//           <button
//             className="btn btn-secondary dropdown-toggle bg-white text-muted "
//             type="button"
//             data-bs-toggle="dropdown"
//             aria-expanded="false"
//           >
//             All equity
//           </button>
//           <ul className="dropdown-menu">
//             <li onClick={(h) => toggleDropdown("equity")}>
//               <a className="dropdown-item" href="#">
//                 All equity
//               </a>
//             </li>
//             <li onClick={(h) => toggleDropdown("mtf")}>
//               <a className="dropdown-item" href="#">
//                 MTF
//               </a>
//             </li>
//             <li onClick={(h) => toggleDropdown("kite")}>
//               <a className="dropdown-item" href="#">
//                 Kite only
//               </a>
//             </li>
//             <li onClick={(h) => toggleDropdown("smallcase")}>
//               <a className="dropdown-item" href="#">
//                 Smallcase
//               </a>
//             </li>
//           </ul>
//         </div>
//       </div>

//       {/* <div className="row">
//         <div className="col-12  text-center ">
//           <img
//             src="https://kite.zerodha.com/static/images/illustrations/holdings.svg"
//             className="w-25 mx-auto d-block "
//           />
//           <p className="fs-6  text-muted">
//             You don't have any stocks in your DEMAT yet. Get started <br />
//             with absolutely free equity investments.
//           </p>
//           <button className="btn btn-primary py-2 px-4 my-3">New basket</button>
//           <br />
//           <a href="">Analytics</a>
//         </div>
//       </div> */}
//       {open === "equity" && (
//         <div className="row">
//           <div className="col-12  text-center ">
//             <img
//               src="https://kite.zerodha.com/static/images/illustrations/holdings.svg"
//               className="w-25 mx-auto d-block "
//             />
//             <p className="fs-6  text-muted">
//               You don't have any stocks in your DEMAT yet. Get started <br />
//               with absolutely free equity investments.
//             </p>
//             <button className="btn btn-primary py-2 px-4 my-3">
//               Get started
//             </button>
//             <br />
//             <a href="">Analytics</a>
//           </div>
//         </div>
//       )}

//       {open === "mtf" && (
//         <div className="row">
//           <div className="col-12  text-center ">
//             <img
//               src="https://kite.zerodha.com/static/images/illustrations/holdings.svg"
//               className="w-25 mx-auto d-block "
//             />
//             <p className="fs-6  text-muted">
//               You don't have any MTF holdings in your DEMAT yet.
//             </p>
//             <button className="btn btn-primary py-2 px-4 my-3">
//               Get started
//             </button>
//             <br />
//             <a href="">Analytics</a>
//           </div>
//         </div>
//       )}

//       {open === "kite" && (
//         <div className="row">
//           <div className="col-12  text-center ">
//             <img
//               src="https://kite.zerodha.com/static/images/illustrations/holdings.svg"
//               className="w-25 mx-auto d-block "
//             />
//             {/* <p className="fs-6  text-muted">
//               You don't have any stocks in your DEMAT yet. Get started <br />
//               with absolutely free equity investments.
//             </p> */}
//             <button className="btn btn-primary py-2 px-4 my-3">
//               Get started
//             </button>
//             <br />
//             <a href="">Analytics</a>
//           </div>
//         </div>
//       )}

//       {open === "smallcase" && (
//         <div className="row">
//           <div className="col-12  text-center ">
//             <img
//               src="https://kite.zerodha.com/static/images/illustrations/holdings.svg"
//               className="w-25 mx-auto d-block "
//             />
//             <p className="fs-6  text-muted">You don't have any smallcases.</p>
//             <button className="btn btn-primary py-2 px-4 my-3">
//               Smallcase
//             </button>
//             <br />
//             <a href=""></a>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Equity;

import React, { useState } from "react";

const Equity = () => {
  const [open, setOpen] = useState("equity");

  const contentList = [
    {
      key: "equity",
      label: "All equity",
      image:
        "https://kite.zerodha.com/static/images/illustrations/holdings.svg",
      message: [
        "You don't have any stocks in your DEMAT yet. Get started",
        " with absolutely free equity investments.",
      ],
      buttonText: "Get started",
      linkText: "Analytics",
    },
    {
      key: "mtf",
      label: "MTF",
      image:
        "https://kite.zerodha.com/static/images/illustrations/holdings.svg",
      message: ["You don't have any MTF holdings in your DEMAT yet."],
      buttonText: "Get started",
      linkText: "Analytics",
    },
    {
      key: "kite",
      label: "Kite only",
      image:
        "https://kite.zerodha.com/static/images/illustrations/holdings.svg",
      message: [""],
      buttonText: "Get started",
      linkText: "Analytics",
    },
    {
      key: "smallcase",
      label: "Smallcase",
      image:
        "https://kite.zerodha.com/static/images/illustrations/holdings.svg",
      message: ["You don't have any smallcases."],
      buttonText: "Smallcase",
      linkText: "",
    },
  ];

  // Find the currently selected item
  const current = contentList.find((item) => item.key === open);

  return (
    <div className="container order-gtt">
      <div className="d-flex justify-content-start align-items-center my-4">
        <p className="fs-3 mx-3" style={{ fontWeight: "300" }}>
          Holdings
        </p>
        <div className="btn-group">
          <button
            className="btn btn-secondary dropdown-toggle bg-white text-muted"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            {current.label}
          </button>
          <ul className="dropdown-menu">
            {contentList.map((item) => (
              <li key={item.key} onClick={() => setOpen(item.key)}>
                <a className="dropdown-item " href="#">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="row">
        <div className="col-12 text-center">
          <img
            src={current.image}
            className="w-25 mx-auto d-block"
            alt={open}
          />
          <p className="fs-6 text-muted">
            {current.message.map((line, i) => (
              <React.Fragment key={i}>
                {line}
                <br />
              </React.Fragment>
            ))}
          </p>
          <button className="btn btn-primary py-2 px-4 my-3">
            {current.buttonText}
          </button>
          <br />
          {current.linkText && <a href="#">{current.linkText}</a>}
        </div>
      </div>
    </div>
  );
};

export default Equity;
