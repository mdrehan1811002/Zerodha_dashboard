import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 988,
  },
  popup: {
    background: "#fff",
    padding: "25px",
    borderRadius: "8px",
    minWidth: "320px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
    position: "relative",
  },
  closeBtn: {
    cursor: "pointer",
    position: "absolute",
    top: "10px",
    right: "10px",
    border: "none",
    padding: "5px 10px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "10px",
    fontSize: "14px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    outline: "none",
    transition: "border-color 0.3s",
  },
  buyBtn: {
    padding: "10px",
    backgroundColor: "#4CAF50",
    color: "#fff",
    fontSize: "14px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
  sellBtn: {
    padding: "10px",
    backgroundColor: "#f44336",
    color: "#fff",
    fontSize: "14px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
};

const BuyStock = ({ mode }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedStock, setSelectedStock] = useState(null);
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [loading, setLoading] = useState(true);
  const apiUrl = process.env.REACT_APP_API_URL;

  useEffect(() => {
    const fetchStock = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${apiUrl}/watchlist/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const stockData = res.data;
        if (mode === "sell" && !stockData.holdings) {
          stockData.holdings = 0;
        }

        // ✅ Sell me avgPrice ko LTP bana do
        if (mode === "sell" && stockData.avragePrice) {
          stockData.currentPrice = stockData.avragePrice;
        } else {
          stockData.currentPrice = stockData.price; // fallback
        }

        setSelectedStock(stockData);

        // Auto-fill buy price (per share)
        if (mode === "buy") {
          setPrice(stockData.price);
        }
      } catch (err) {
        console.error(err);
        alert("Failed to fetch stock data.");
        navigate(-1);
      } finally {
        setLoading(false);
      }
    };
    fetchStock();
  }, [id, mode]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  if (loading || !selectedStock) {
    return (
      <div className="loadingStyle">
        <div className="loader"></div>
      </div>
    );
  }

  const handleQuantityChange = (e) => {
    const qty = e.target.value;
    setQuantity(qty);

    if (mode === "buy" && qty && selectedStock.price) {
      setPrice((qty * selectedStock.price).toFixed(2));
    }
  };

  const handlePriceChange = (e) => {
    const prc = e.target.value;
    setPrice(prc);

    if (mode === "buy" && prc && selectedStock.price) {
      setQuantity((prc / selectedStock.price).toFixed(2));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");

      // SELL quantity check
      if (mode === "sell" && Number(quantity) > selectedStock.holdings) {
        alert("You don't have enough quantity. Please check your Holdings.");
        return;
      }

      const payload =
        mode === "buy"
          ? {
              watchlistId: selectedStock._id,
              quantity: Number(quantity),
              price: Number(price), // ✅ buy me price jayega
            }
          : {
              watchlistId: selectedStock._id,
              quantity: Number(quantity), // ✅ sell me sirf quantity
            };

      const res = await axios.post(`${apiUrl}/order/${mode}`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      console.log(res.data);

      alert(
        mode === "sell"
          ? "Stock sold successfully ✅"
          : "Stock purchased successfully ✅"
      );

      navigate("/holdings/holding");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || `${mode} failed`);
    }
  };

  return (
    <div style={styles.overlay} onClick={() => navigate(-1)}>
      <div style={styles.popup} onClick={(e) => e.stopPropagation()}>
        <button onClick={() => navigate(-1)} style={styles.closeBtn}>
          X
        </button>
        <h2>{selectedStock.name}</h2>

        {mode === "buy" ? (
          <h5>Market Price: {selectedStock.price}</h5>
        ) : (
          <h5>LTP (Avg Price): {selectedStock.currentPrice}</h5>
        )}

        {mode === "sell" && (
          <small>
            Your Holdings: {selectedStock.holdings} | Avg Price per share:{" "}
            {selectedStock.currentPrice}
          </small>
        )}

        <form style={styles.form} onSubmit={handleSubmit}>
          {mode === "buy" && (
            <input
              type="number"
              placeholder="Price"
              style={styles.input}
              value={price}
              onChange={handlePriceChange}
              required
            />
          )}
          <input
            type="number"
            min={1}
            max={mode === "sell" ? selectedStock.holdings : undefined}
            placeholder="Quantity"
            style={styles.input}
            value={quantity}
            onChange={handleQuantityChange}
            required
          />
          <button
            type="submit"
            style={mode === "buy" ? styles.buyBtn : styles.sellBtn}
            disabled={
              mode === "sell" && Number(quantity) > selectedStock.holdings
            }
          >
            {mode === "buy" ? "Buy" : "Sell"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BuyStock;
