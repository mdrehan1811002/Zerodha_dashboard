// import React, { useState, useEffect } from "react";
// import axios from "axios";

// import "./style.css";
// const Holding = () => {
//   const [allHoldings, setAllHoldings] = useState([]);
//   const apiUrl = process.env.REACT_APP_API_URL;
//   useEffect(() => {
//     axios.get(`${apiUrl}/allHoldings`).then((res) => {
//       setAllHoldings(res.data);
//     });
//   }, []);

//   return (
//     <>
//       <h3 className="title">Holdings ({allHoldings.length})</h3>

//       <div className="order-table">
//         <table className="table">
//           <tr>
//             <th>Instrument</th>
//             <th>Qty.</th>
//             <th>avg. cost</th>
//             <th>LTP</th>
//             <th>Cur. val</th>
//             <th>P&L</th>
//             <th>Net chg.</th>
//             <th>Day chg.</th>
//           </tr>

//           {allHoldings.map((stock, index) => {
//             const curValue = stock.price * stock.quantity;
//             const isProfit = curValue - stock.avg * stock.quantity >= 0.0;
//             const profClass = isProfit ? "profit" : "loss";
//             const dayClass = stock.isLoss ? "loss" : "profit";

//             return (
//               <tr key={index}>
//                 <td>{stock.name}</td>
//                 <td>{stock.quantity}</td>
//                 <td>{stock.avragePrice.toFixed(2)}</td>
//                 <td>{stock.price.toFixed(2)}</td>
//                 <td>{curValue.toFixed(2)}</td>
//                 <td className={profClass}>
//                   {(curValue - stock.avragePrice * stock.quantity).toFixed(2)}
//                 </td>
//                 <td className={profClass}>{stock.net}</td>
//                 <td className={dayClass}>{stock.day}</td>
//               </tr>
//             );
//           })}
//         </table>
//       </div>

//       <div className="row">
//         <div className="col">
//           <h5>
//             29,875.<span>55</span>{" "}
//           </h5>
//           <p>Total investment</p>
//         </div>
//         <div className="col">
//           <h5>
//             31,428.<span>95</span>{" "}
//           </h5>
//           <p>Current value</p>
//         </div>
//         <div className="col">
//           <h5>1,553.40 (+5.20%)</h5>
//           <p>P&L</p>
//         </div>
//       </div>
//       {/* <VerticalGraph data={data} /> */}
//     </>
//   );
// };

// export default Holding;

// import React, { useState, useEffect } from "react";
// import axios from "axios";

// import "./style.css";

// const Holding = () => {
//   const [allHoldings, setAllHoldings] = useState([]);
//   const apiUrl = process.env.REACT_APP_API_URL;

//   useEffect(() => {
//     axios.get(`${apiUrl}/allHoldings`).then((res) => {
//       setAllHoldings(res.data);
//     });
//   }, []);

//   return (
//     <>
//       <h3 className="title">Holdings ({allHoldings.length})</h3>

//       <div className="order-table">
//         <table className="table">
//           <thead>
//             <tr>
//               <th>Instrument</th>
//               <th>Qty.</th>
//               <th>avg. cost</th>
//               <th>LTP</th>
//               <th>Cur. val</th>
//               <th>P&L</th>
//               <th>Net chg.</th>
//               <th>Day chg.</th>
//             </tr>
//           </thead>
//           <tbody>
//             {allHoldings.map((stock, index) => (
//               <tr key={index}>
//                 <td>{stock.name}</td>
//                 <td>{stock.quantity}</td>
//                 <td>{stock.avragePrice.toFixed(2)}</td>
//                 <td>{stock.price.toFixed(2)}</td>
//                 <td>{(stock.price * stock.quantity).toFixed(2)}</td>
//                 <td>
//                   {(
//                     stock.price * stock.quantity -
//                     stock.avragePrice * stock.quantity
//                   ).toFixed(2)}
//                 </td>
//                 <td>{stock.net}</td>
//                 <td>{stock.day}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </>
//   );
// };

// export default Holding;

// import React, { useState, useEffect } from "react";
// import axios from "axios";

// import "./style.css";

// const Holding = () => {
//   const [allHoldings, setAllHoldings] = useState([]);
//   const apiUrl = process.env.REACT_APP_API_URL;

//   useEffect(() => {
//     axios
//       .get(`${apiUrl}/allHoldings`) // backend should send all required fields
//       .then((res) => setAllHoldings(res.data))
//       .catch((err) => console.error(err));
//   }, []);

//   return (
//     <>
//       <h3 className="title">Holdings ({allHoldings.length})</h3>

//       <div className="order-table">
//         <table className="table">
//           <thead>
//             <tr>
//               <th>Instrument</th>
//               <th>Qty.</th>
//               <th>avg. cost</th>
//               <th>LTP</th>
//               <th>Cur. val</th>
//               <th>P&L</th>
//               <th>Net chg.</th>
//               <th>Day chg.</th>
//             </tr>
//           </thead>
//           <tbody>
//             {allHoldings.map((stock, index) => (
//               <tr key={index}>
//                 <td>{stock.name}</td>
//                 <td>{stock.quantity}</td>
//                 <td>{Number(stock.avragePrice).toFixed(2)}</td>
//                 <td>{Number(stock.price).toFixed(2)}</td>
//                 <td>{Number(stock.curValue).toFixed(2)}</td>
//                 <td className={stock.profitLoss >= 0 ? "profit" : "loss"}>
//                   {Number(stock.profitLoss).toFixed(2)}
//                 </td>
//                 <td className={stock.netChange >= 0 ? "profit" : "loss"}>
//                   {stock.net}
//                 </td>
//                 <td className={stock.dayChange >= 0 ? "profit" : "loss"}>
//                   {stock.day}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       <div className="row">
//         <div className="col">
//           <h5>{Number(allHoldings.totalInvestment).toFixed(2)}</h5>
//           <p>Total investment</p>
//         </div>
//         <div className="col">
//           <h5>{Number(allHoldings.currentValue).toFixed(2)}</h5>
//           <p>Current value</p>
//         </div>
//         <div className="col">
//           <h5>
//             {Number(allHoldings.totalPL).toFixed(2)} (
//             {Number(allHoldings.totalPLPercent).toFixed(2)}%)
//           </h5>
//           <p>P&L</p>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Holding;

// import React, { useState, useEffect } from "react";
// import axios from "axios";

// import "./style.css";

// const Holding = () => {
//   const [allHoldings, setAllHoldings] = useState([]);
//   const [summary, setSummary] = useState({});
//   const apiUrl = process.env.REACT_APP_API_URL;

//   const token = localStorage.getItem("token"); // or wherever you store it

//   useEffect(() => {
//     axios
//       .get(`${apiUrl}/allHoldings`, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       })
//       .then((res) => {
//         setAllHoldings(res.data.holdings || []);
//         setSummary({
//           totalInvestment: res.data.totalInvestment || 0,
//           currentValue: res.data.currentValue || 0,
//           totalPL: res.data.totalPL || 0,
//           totalPLPercent: res.data.totalPLPercent || 0,
//         });
//       })
//       .catch((err) => console.error(err));
//   }, [apiUrl]);

//   // return (
//   //   <>
//   //     <h3 className="title">Holdings ({allHoldings.length})</h3>

//   //     <div className="order-table">
//   //       <table className="table">
//   //         <thead>
//   //           <tr>
//   //             <th>Instrument</th>
//   //             <th>Qty.</th>
//   //             <th>avg. cost</th>
//   //             <th>LTP</th>
//   //             <th>Cur. val</th>
//   //             <th>P&L</th>
//   //             <th>Net chg.</th>
//   //             <th>Day chg.</th>
//   //           </tr>
//   //         </thead>
//   //         <tbody>
//   //           {allHoldings.map((stock, index) => (
//   //             <tr key={index}>
//   //               <td>{stock.name}</td>
//   //               <td>{stock.quantity}</td>
//   //               <td>{Number(stock.avragePrice).toFixed(2)}</td>
//   //               <td>{Number(stock.price).toFixed(2)}</td>
//   //               <td>{Number(stock.curValue).toFixed(2)}</td>
//   //               <td className={stock.profitLoss >= 0 ? "profit" : "loss"}>
//   //                 {Number(stock.profitLoss).toFixed(2)}
//   //               </td>
//   //               <td className={parseFloat(stock.net) >= 0 ? "profit" : "loss"}>
//   //                 {stock.net}
//   //               </td>
//   //               <td className={parseFloat(stock.day) >= 0 ? "profit" : "loss"}>
//   //                 {stock.day}
//   //               </td>
//   //             </tr>
//   //           ))}
//   //         </tbody>
//   //       </table>
//   //     </div>

//   //     <div className="row">
//   //       <div className="col">
//   //         <h5>{Number(summary.totalInvestment).toFixed(2)}</h5>
//   //         <p>Total investment</p>
//   //       </div>
//   //       <div className="col">
//   //         <h5>{Number(summary.currentValue).toFixed(2)}</h5>
//   //         <p>Current value</p>
//   //       </div>
//   //       <div className="col">
//   //         <h5>
//   //           {Number(summary.totalPL).toFixed(2)} (
//   //           {Number(summary.totalPLPercent).toFixed(2)}%)
//   //         </h5>
//   //         <p>P&L</p>
//   //       </div>
//   //     </div>
//   //   </>
//   // );

//   // const formatNumber = (num) => {
//   //   if (isNaN(num)) return 0;

//   //   const absNum = Math.abs(num); // sign hata ke formatting ke liye

//   //   let formatted;
//   //   if (absNum >= 10000000) {
//   //     formatted = (absNum / 10000000).toFixed(1).replace(/\.0$/, "") + "Cr"; // Crore
//   //   } else if (absNum >= 100000) {
//   //     formatted = (absNum / 100000).toFixed(1).replace(/\.0$/, "") + "L"; // Lakh
//   //   } else if (absNum >= 1000) {
//   //     formatted = (absNum / 1000).toFixed(1).replace(/\.0$/, "") + "k"; // Thousand
//   //   } else {
//   //     formatted = absNum.toFixed(2);
//   //   }

//   //   return num < 0 ? `-${formatted}` : formatted; // agar negative hai toh sign lagao
//   // };

//   // return (
//   //   <>
//   //     <h3 className="title">Holdings ({allHoldings.length})</h3>

//   //     {allHoldings.length === 0 ? (
//   //       <div className="no-holdings">
//   //         <p>You don’t have any holdings yet.</p>
//   //       </div>
//   //     ) : (
//   //       <>
//   //         <div className="order-table">
//   //           <table className="table">
//   //             <thead>
//   //               <tr>
//   //                 <th>Instrument</th>
//   //                 <th>Qty.</th>
//   //                 <th>avg. cost</th>
//   //                 <th>LTP</th>
//   //                 <th>Cur. val</th>
//   //                 <th>P&L</th>
//   //                 <th>Net chg.</th>
//   //                 <th>Day chg.</th>
//   //               </tr>
//   //             </thead>
//   //             <tbody>
//   //               {allHoldings.map((stock, index) => (
//   //                 <tr key={index}>
//   //                   <td>{stock.name}</td>
//   //                   <td>{formatNumber(Number(stock.quantity))}</td>
//   //                   <td>{formatNumber(Number(stock.avragePrice))}</td>
//   //                   <td>{formatNumber(Number(stock.price))}</td>
//   //                   <td>{formatNumber(Number(stock.curValue))}</td>
//   //                   <td className={stock.profitLoss >= 0 ? "profit" : "loss"}>
//   //                     {formatNumber(Number(stock.profitLoss))}
//   //                   </td>
//   //                   <td
//   //                     className={parseFloat(stock.net) >= 0 ? "profit" : "loss"}
//   //                   >
//   //                     {stock.net}
//   //                   </td>
//   //                   <td
//   //                     className={parseFloat(stock.day) >= 0 ? "profit" : "loss"}
//   //                   >
//   //                     {stock.day}
//   //                   </td>
//   //                 </tr>
//   //               ))}
//   //             </tbody>
//   //           </table>
//   //         </div>

//   //         {/* Summary tab bhi sirf tabhi dikhe jab holdings ho */}
//   //         <div className="row">
//   //           <div className="col">
//   //             <h5>{formatNumber(Number(summary.totalInvestment))}</h5>
//   //             <p>Total investment</p>
//   //           </div>
//   //           <div className="col">
//   //             <h5>{formatNumber(Number(summary.currentValue))}</h5>
//   //             <p>Current value</p>
//   //           </div>
//   //           <div className="col">
//   //             <h5 className={summary.totalPL >= 0 ? "profit" : "loss"}>
//   //               {formatNumber(Number(summary.totalPL))} (
//   //               {Number(summary.totalPLPercent).toFixed(2)}%)
//   //             </h5>
//   //             <p>P&L</p>
//   //           </div>
//   //         </div>
//   //       </>
//   //     )}
//   //   </>
//   // );

//   const formatNumber = (num) => {
//     if (isNaN(num)) return 0;

//     const absNum = Math.abs(num);

//     let formatted;
//     if (absNum >= 10000000)
//       formatted = (absNum / 10000000).toFixed(2).replace(/\.00$/, "") + "Cr";
//     else if (absNum >= 100000)
//       formatted = (absNum / 100000).toFixed(2).replace(/\.00$/, "") + "L";
//     else if (absNum >= 1000)
//       formatted = (absNum / 1000).toFixed(2).replace(/\.00$/, "") + "k";
//     else formatted = absNum.toFixed(2);

//     return num < 0 ? `-${formatted}` : formatted;
//   };

//   return (
//     <>
//       <h3 className="title">Holdings ({allHoldings.length})</h3>

//       {allHoldings.length === 0 ? (
//         <div className="no-holdings">
//           <p>You don’t have any holdings yet.</p>
//         </div>
//       ) : (
//         <>
//           <div className="order-table">
//             <table className="table">
//               <thead>
//                 <tr>
//                   <th>Instrument</th>
//                   <th>Qty.</th>
//                   <th>avg. cost</th>
//                   <th>LTP</th>
//                   <th>Cur. val</th>
//                   <th>P&L</th>
//                   <th>Net chg.</th>
//                   <th>Day chg.</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {allHoldings.map((stock, index) => (
//                   <tr key={index}>
//                     <td>{stock.name}</td>
//                     <td>{formatNumber(stock.quantity)}</td>
//                     <td>{formatNumber(stock.avragePrice)}</td>
//                     <td>{formatNumber(stock.price)}</td>
//                     <td>{formatNumber(stock.curValue)}</td>
//                     <td className={stock.profitLoss >= 0 ? "profit" : "loss"}>
//                       {formatNumber(stock.profitLoss)}
//                     </td>
//                     <td className={stock.net >= 0 ? "profit" : "loss"}>
//                       {stock.net.toFixed(2)}%
//                     </td>
//                     <td className={stock.day >= 0 ? "profit" : "loss"}>
//                       {stock.day.toFixed(2)}%
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           <div className="row">
//             <div className="col">
//               <h5>{formatNumber(summary.totalInvestment)}</h5>
//               <p>Total investment</p>
//             </div>
//             <div className="col">
//               <h5>{formatNumber(summary.currentValue)}</h5>
//               <p>Current value</p>
//             </div>
//             <div className="col">
//               <h5 className={summary.totalPL >= 0 ? "profit" : "loss"}>
//                 {formatNumber(summary.totalPL)} (
//                 {summary.totalPLPercent.toFixed(2)}%)
//               </h5>
//               <p>P&L</p>
//             </div>
//           </div>
//         </>
//       )}
//     </>
//   );
// };

// export default Holding;

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "./style.css";

// const Holding = () => {
//   const [allHoldings, setAllHoldings] = useState([]);
//   const [summary, setSummary] = useState({});
//   const apiUrl = process.env.REACT_APP_API_URL;
//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     axios
//       .get(`${apiUrl}/allHoldings`, {
//         headers: { Authorization: `Bearer ${token}` },
//       })
//       .then((res) => {
//         setAllHoldings(res.data.holdings || []);
//         setSummary({
//           totalInvestment: res.data.totalInvestment || 0,
//           currentValue: res.data.currentValue || 0,
//           totalPL: res.data.totalPL || 0,
//           totalPLPercent: res.data.totalPLPercent || 0,
//         });
//       })
//       .catch((err) => console.error(err));
//   }, [apiUrl]);

//   const formatNumber = (num) => {
//     if (isNaN(num)) return 0;
//     const absNum = Math.abs(num);
//     let formatted;

//     if (absNum >= 10000000)
//       formatted = (absNum / 10000000).toFixed(2).replace(/\.00$/, "") + "Cr";
//     else if (absNum >= 100000)
//       formatted = (absNum / 100000).toFixed(2).replace(/\.00$/, "") + "L";
//     else if (absNum >= 1000)
//       formatted = (absNum / 1000).toFixed(2).replace(/\.00$/, "") + "k";
//     else formatted = absNum.toFixed(2);

//     return num < 0 ? `-${formatted}` : formatted;
//   };

//   return (
//     <>
//       <h3 className="title">Holdings ({allHoldings.length})</h3>

//       {allHoldings.length === 0 ? (
//         <div className="no-holdings">
//           <p>You don’t have any holdings yet.</p>
//         </div>
//       ) : (
//         <>
//           <div className="order-table">
//             <table className="table">
//               <thead>
//                 <tr>
//                   <th>Instrument</th>
//                   <th>Qty.</th>
//                   <th>avg. cost</th>
//                   <th>LTP</th>
//                   <th>Cur. val</th>
//                   <th>P&L</th>
//                   <th>Net chg.</th>
//                   <th>Day chg.</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {allHoldings.map((stock, index) => (
//                   <tr key={index}>
//                     <td>{stock.name}</td>
//                     <td>{formatNumber(stock.quantity)}</td>
//                     <td>{formatNumber(stock.avragePrice)}</td>
//                     <td>{formatNumber(stock.price)}</td>
//                     <td>{formatNumber(stock.curValue)}</td>
//                     <td className={stock.profitLoss >= 0 ? "profit" : "loss"}>
//                       {formatNumber(stock.profitLoss)}
//                     </td>
//                     <td className={stock.net >= 0 ? "profit" : "loss"}>
//                       {stock.net.toFixed(2)}%
//                     </td>
//                     <td className={stock.day >= 0 ? "profit" : "loss"}>
//                       {stock.day.toFixed(2)}%
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           <div className="row">
//             <div className="col">
//               <h5>{formatNumber(summary.totalInvestment)}</h5>
//               <p>Total investment</p>
//             </div>
//             <div className="col">
//               <h5>{formatNumber(summary.currentValue)}</h5>
//               <p>Current value</p>
//             </div>
//             <div className="col">
//               <h5 className={summary.totalPL >= 0 ? "profit" : "loss"}>
//                 {formatNumber(summary.totalPL)} (
//                 {summary.totalPLPercent.toFixed(2)}%)
//               </h5>
//               <p>P&L</p>
//             </div>
//           </div>
//         </>
//       )}
//     </>
//   );
// };

// export default Holding;

import React, { useState, useEffect } from "react";
import axios from "axios";
import "./style.css";

const Holding = () => {
  const [allHoldings, setAllHoldings] = useState([]);
  const [summary, setSummary] = useState({});
  const apiUrl = process.env.REACT_APP_API_URL;
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get(`${apiUrl}/allHoldings`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setAllHoldings(res.data.holdings || []);
        setSummary({
          totalInvestment: res.data.totalInvestment ?? 0,
          currentValue: res.data.currentValue ?? 0,
          totalPL: res.data.totalPL ?? 0,
          totalPLPercent: res.data.totalPLPercent ?? 0,
        });
      })
      .catch((err) => console.error(err));
  }, [apiUrl, token]);

  const formatNumber = (num) => {
    if (num === undefined || num === null || isNaN(num)) return 0;
    const absNum = Math.abs(num);
    let formatted;

    if (absNum >= 10000000)
      formatted = (absNum / 10000000).toFixed(2).replace(/\.00$/, "") + "Cr";
    else if (absNum >= 100000)
      formatted = (absNum / 100000).toFixed(2).replace(/\.00$/, "") + "L";
    else if (absNum >= 1000)
      formatted = (absNum / 1000).toFixed(2).replace(/\.00$/, "") + "k";
    else formatted = absNum.toFixed(2);

    return num < 0 ? `-${formatted}` : formatted;
  };

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      {allHoldings.length === 0 ? (
        <div className="no-holdings">
          <p>You don’t have any holdings yet.</p>
        </div>
      ) : (
        <>
          <div className="order-table">
            <table className="table">
              <thead>
                <tr>
                  <th>Instrument</th>
                  <th>Qty.</th>
                  <th>avg. cost</th>
                  <th>LTP</th>
                  <th>Cur. val</th>
                  <th>P&L</th>
                  <th>Net chg.</th>
                  <th>Day chg.</th>
                </tr>
              </thead>
              <tbody>
                {allHoldings.map((stock, index) => (
                  <tr key={index}>
                    <td>{stock?.name ?? "--"}</td>
                    <td>{formatNumber(stock?.quantity ?? 0)}</td>
                    <td>{formatNumber(stock?.avragePrice ?? 0)}</td>
                    <td>{formatNumber(stock?.price ?? 0)}</td>
                    <td>{formatNumber(stock?.curValue ?? 0)}</td>
                    <td
                      className={
                        (stock?.profitLoss ?? 0) >= 0 ? "profit" : "loss"
                      }
                    >
                      {formatNumber(stock?.profitLoss ?? 0)}
                    </td>
                    <td className={(stock?.net ?? 0) >= 0 ? "profit" : "loss"}>
                      {(stock?.net ?? 0).toFixed(2)}%
                    </td>
                    <td className={(stock?.day ?? 0) >= 0 ? "profit" : "loss"}>
                      {(stock?.day ?? 0).toFixed(2)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="row">
            <div className="col">
              <h5>{formatNumber(summary.totalInvestment ?? 0)}</h5>
              <p>Total investment</p>
            </div>
            <div className="col">
              <h5>{formatNumber(summary.currentValue ?? 0)}</h5>
              <p>Current value</p>
            </div>
            <div className="col">
              <h5 className={(summary.totalPL ?? 0) >= 0 ? "profit" : "loss"}>
                {formatNumber(summary.totalPL ?? 0)} (
                {(summary.totalPLPercent ?? 0).toFixed(2)}%)
              </h5>
              <p>P&L</p>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Holding;
