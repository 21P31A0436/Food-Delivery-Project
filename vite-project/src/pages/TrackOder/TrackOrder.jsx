import React, { useEffect, useState, useContext } from "react";
import "./TrackOrder.css";
import { assets } from "../../assets/assets";
import { useParams } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import axios from "axios";

const TrackOrder = () => {
  const { orderId } = useParams();
  const { url, token } = useContext(StoreContext);
  const [order, setOrder] = useState(null);
  const [remainingTime, setRemainingTime] = useState(null);

  const steps = [
    { label: "Placed", key: "placed",  },
    { label: "Confirmed", key: "confirmed",  },
    { label: "Preparing", key: "preparing", },
    { label: "Out for delivery", key: "out_for_delivery",},
    { label: "Delivered", key: "delivered",  },
  ];

  useEffect(() => {
    if (!token) return;
    const fetchOrder = async () => {
      try {
        const response = await axios.get(`${url}/api/order/order/${orderId}`, {
          headers: { token },
        });
        if (response.data.success) {
          setOrder(response.data.data);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchOrder();
  }, [orderId, token]);

  // Countdown timer for ETA
  useEffect(() => {
    if (!order || !order.eta) return;
    const etaMinutes = parseInt(order.eta.split("–")[1] || order.eta); // extract minutes
    const etaTime = new Date(order.timeline[0].timestamp).getTime() + etaMinutes * 60 * 1000;

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const diff = etaTime - now;
      if (diff <= 0) {
        setRemainingTime("Arriving soon");
        clearInterval(interval);
      } else {
        const mins = Math.floor(diff / (1000 * 60));
        const secs = Math.floor((diff % (1000 * 60)) / 1000);
        setRemainingTime(`${mins}m ${secs}s`);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [order]);

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  if (!order) return <p>Loading order...</p>;

  const currentStepIndex = steps.findIndex(s => s.key === order.status);

  return (
    <div className="track-order-page">
      <div className="track-header">
        <h2>Track Your Order</h2>
        <p>Order ID: <b>{order._id}</b></p>
        <span className="placed-time">
          Placed at {formatTime(order.timeline[0]?.timestamp)}
        </span>
      </div>

      {/* ETA CARD */}
      <div className="eta-box">
        <img src={assets.time_icon} alt="" />
        <div>
          <p>Estimated Delivery</p>
          <h3>{remainingTime || order.eta}</h3>
        </div>
      </div>

      {/* HORIZONTAL TIMELINE */}
      <div className="timeline horizontal">
        
        {steps.map((step, i) => {
          const timelineStep = order.timeline.find(t => t.status === step.key);
          const isActive = i <= currentStepIndex;
          const isCurrent = i === currentStepIndex;

          return (
            <div key={i} className={`step ${isActive ? "active" : ""} ${isCurrent ? "current" : ""}`}>
              <div className="icon-wrap">
                {/* <img alt={step.label}  /> */}
                <p className="step-label">{step.label}</p>
                {isCurrent && <div className="pulse"></div>} {/* animated circle */}
              </div>
              {/* <p>{step.label}</p> */}
              {timelineStep && (
                <span className="timestamp">{formatTime(timelineStep.timestamp)}</span>
              )}
              {i < steps.length - 1 && <div className={`line ${i < currentStepIndex ? "filled" : ""}`}></div>}
            </div>
          );
        })}
        {/* Moving delivery icon
        {currentStepIndex < steps.length - 1 && (
          <div
            className="moving-bike"
            style={{ left: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
          >
            <img src={assets.delivery_bike} alt="delivery bike" />
          </div>
        )} */}


      </div>
    </div>
  );
};

export default TrackOrder;
