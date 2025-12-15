import React from "react";
import { Route, Routes, Navigate } from "react-router-dom";

import Summary from "./Summary";
import Order from "./Order";
import Holdings from "./Holdings";
import Positions from "./Positions";
import Funds from "./Funds";
import App from "./App";
import NotFound from "./NotFound";
import Bids from "./Bids";

// order paths
import OrderPage from "./order/OrderPage";
import Alert from "./order/Alert";
import Basket from "./order/Basket";
import Gtt from "./order/Gtt";
import Sip from "./order/Sip";

// holdings paths
import All from "./holding/All";
import Equity from "./holding/Equity";
import MutualFund from "./holding/MutualFund";
import Ipo from "./bid/Ipo";
import GovtSecurities from "./bid/GovtSecurities";
import Auctions from "./bid/Auctions";
import Holding from "./holding/Holding";
import Watchlist from "./Watchlist";
import BuyStock from "./BuyStock";

const Dashboard = () => {
  return (
    <div className="container-fluid ">
      <div className="dashboard-container row " style={{ paddingTop: "60px" }}>
        <div
          className="col-12 col-lg-4 border-end d-none d-lg-block  shadow-sm"
          style={{ height: "100vh", position: "fixed", zIndex: "-4" }}
        >
          <Watchlist />
        </div>
        {/* Right Content Area */}
        <div
          className="col-12 col-lg-8  "
          style={{ position: "absolute", right: "0", zIndex: "-2" }}
        >
          <Routes>
            <Route exact path="/" element={<Summary />} />
            <Route path="/orders/*" element={<Order />}>
              <Route index element={<OrderPage />} />
              <Route path="gtts" element={<Gtt />} />
              <Route path="baskets" element={<Basket />} />
              <Route path="sips" element={<Sip />} />
              <Route path="alerts" element={<Alert />} />
            </Route>
            <Route path="/holdings/*" element={<Holdings />}>
              <Route index element={<Navigate to="all" replace />} />
              <Route path="all" element={<All />} />
              <Route path="equity" element={<Equity />} />
              <Route path="mutualfund" element={<MutualFund />} />
              <Route path="holding" element={<Holding />} />
            </Route>
            <Route path="/positions" element={<Positions />} />
            <Route path="/bids/*" element={<Bids />}>
              <Route index element={<Navigate to="ipo" replace />} />
              <Route path="ipo" element={<Ipo />} />
              <Route path="gsecs" element={<GovtSecurities />} />
              <Route path="auctions" element={<Auctions />} />
            </Route>
            <Route path="/funds" element={<Funds />} />
            <Route path="/apps" element={<App />} />
            <Route path="watchlist/*" element={<Watchlist />} />

            <Route path="/buy/:id" element={<BuyStock mode="buy" />} />
            <Route path="/sell/:id" element={<BuyStock mode="sell" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
