import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { foodOffers, getOfferDiscount } from "../data/offers";

function Checkout() {
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] =
    useState("COD");

  const [discount, setDiscount] =
    useState(0);

  const [appliedCoupon, setAppliedCoupon] =
    useState("");

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const applyCoupon = (couponCode) => {
    if (appliedCoupon) {
      alert(
        "Only one coupon can be applied per order"
      );
      return;
    }

    const offer = foodOffers.find(
      (availableOffer) => availableOffer.code === couponCode
    );

    if (!offer || totalPrice < offer.minimumFoodSubtotal) {
      alert(
        offer
          ? `${couponCode} requires a food subtotal of at least ₹${offer.minimumFoodSubtotal}.`
          : "This offer code is not valid."
      );
      return;
    }

    setDiscount(getOfferDiscount(offer, totalPrice));
    setAppliedCoupon(couponCode);
  };

  const removeCoupon = () => {
    setAppliedCoupon("");
    setDiscount(0);
  };

  const finalAmount =
    totalPrice - discount;

 const handlePlaceOrder = () => {
  const currentUser =
    localStorage.getItem("currentUser");

  if (!currentUser) {
    alert("Please login first");
    navigate("/login");
    return;
  }

  const newOrder = {
    id: crypto.randomUUID(),
    userEmail: currentUser,
    items: cartItems,
    total: finalAmount,
    paymentMethod,
    paymentStatus: "Pending",
    status: "Preparing",
    coupon: appliedCoupon,
    discount,
    date: new Date().toLocaleString(),
  };

  const oldOrders =
    JSON.parse(
      localStorage.getItem("orders")
    ) || [];

  localStorage.setItem(
    "orders",
    JSON.stringify([
      ...oldOrders,
      newOrder,
    ])
  );

  

    alert("Order Placed Successfully");

    if (paymentMethod === "ONLINE") {
      navigate("/payment");
    } else {
      navigate("/orders");
    }
  };

  return (
    <div className="checkout-container">
      <h1>Checkout</h1>

      {cartItems.map((item) => (
        <div
          key={item._id}
          className="checkout-item"
        >
          <h3>{item.name}</h3>

          <p>
            Qty: {item.quantity}
          </p>

          <p>
            ₹
            {item.price *
              item.quantity}
          </p>
        </div>
      ))}

      <h3>
        Subtotal: ₹{totalPrice}
      </h3>

      <h3>Food subtotal offers</h3>

      <div className="coupon-list">
        {foodOffers.map((offer) => {
          const eligible = totalPrice >= offer.minimumFoodSubtotal;

          return (
            <button
              key={offer.code}
              onClick={() => applyCoupon(offer.code)}
              disabled={Boolean(appliedCoupon) || !eligible}
            >
              {offer.code} -{" "}
              {offer.discountPercent
                ? `${offer.discountPercent}% OFF`
                : `₹${offer.discountAmount} OFF`}
              {" "}on ₹{offer.minimumFoodSubtotal}+ food subtotal
            </button>
          );
        })}
      </div>

      {appliedCoupon && (
        <>
          <h3>
            Applied Coupon:
            {appliedCoupon}
          </h3>

          <button
            onClick={removeCoupon}
          >
            Remove Coupon
          </button>
        </>
      )}

      <h3>
        Discount: ₹
        {discount.toFixed(2)}
      </h3>

      <h2>
        Final Total: ₹
        {finalAmount.toFixed(2)}
      </h2>

      <h3>
        Select Payment Method
      </h3>

      <select
        value={paymentMethod}
        onChange={(e) =>
          setPaymentMethod(
            e.target.value
          )
        }
      >
        <option value="COD">
          Cash On Delivery
        </option>

        <option value="ONLINE">
          Online Payment
        </option>
      </select>

      <br />
      <br />

      <button
        onClick={handlePlaceOrder}
      >
        Place Order
      </button>
    </div>
  );
}

export default Checkout;