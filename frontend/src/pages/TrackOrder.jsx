import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function TrackOrder() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const refreshOrder = () => {
      const currentUser = localStorage.getItem("currentUser");
      const orders = JSON.parse(localStorage.getItem("orders") || "[]");
      const trackedOrder = orders.find(
        (savedOrder, index) =>
          String(savedOrder.id || `legacy-${index}`) === id &&
          savedOrder.userEmail === currentUser
      );

      setOrder(trackedOrder || null);
      setIsLoading(false);
    };

    refreshOrder();
    const intervalId = window.setInterval(refreshOrder, 5000);
    window.addEventListener("storage", refreshOrder);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener("storage", refreshOrder);
    };
  }, [id]);

  if (isLoading) {
    return (
      <main className="track-order-page">
        <p>Loading order details...</p>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="track-order-page">
        <h1>Order not found</h1>
        <p>This order may not belong to the currently signed-in account.</p>
        <Link to="/orders">Back to My Orders</Link>
      </main>
    );
  }

  const status = String(order.status || "Delivered")
    .trim()
    .toLowerCase()
    .replace(/[_-]/g, " ");
  const steps = ["Order Placed", "Preparing", "Out for Delivery", "Delivered"];
  const statusStep = {
    placed: 0,
    "order placed": 0,
    pending: 0,
    preparing: 1,
    "out for delivery": 2,
    "on the way": 2,
    delivered: 3,
  }[status];
  const isCancelled = status === "cancelled";
  const activeStep = statusStep ?? 0;
  const orderTotal = order.total ?? order.totalAmount;

  return (
    <main className="track-order-page">
      <Link to="/orders" className="track-order-back">
        ← Back to My Orders
      </Link>
      <section className="track-order-card">
        <h1>Track Your Order</h1>
        <p className="track-order-id">Order ID: {order.id || id}</p>
        <p className="track-order-status">
          Current status: <strong>{order.status || "Delivered"}</strong>
        </p>

        {isCancelled ? (
          <p className="track-order-cancelled">This order has been cancelled.</p>
        ) : (
          <ol className="tracking-steps">
            {steps.map((step, index) => (
              <li
                className={index <= activeStep ? "tracking-step is-complete" : "tracking-step"}
                key={step}
              >
                <span className="tracking-step-marker">
                  {index < activeStep ? "✓" : index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        )}

        <div className="tracking-order-details">
          <h2>Order Details</h2>
          {(order.items || []).map((item, index) => {
            const food = item.foodId && typeof item.foodId === "object"
              ? item.foodId
              : item;
            const itemId = item._id || food._id || index;

            return (
              <p key={itemId}>
                {food.name || "Food item"} × {item.quantity || 1}
              </p>
            );
          })}
          <p>Total: ₹{Number(orderTotal || 0).toFixed(2)}</p>
          <p>Payment method: {order.paymentMethod || "Not specified"}</p>
          <p>Payment status: {order.paymentStatus || "Not specified"}</p>
          <p>Order date: {order.date || order.createdAt || "Not available"}</p>
        </div>
        <p className="tracking-refresh-note">Order status refreshes automatically.</p>
      </section>
    </main>
  );
}

export default TrackOrder;