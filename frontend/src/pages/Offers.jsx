import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { foodOffers } from "../data/offers";

function Offers() {
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const foodSubtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="offers-page">
      <h1>Today's Delicious Deals</h1>
      <p className="offers-intro">
        Offers unlock when your food subtotal reaches the minimum spend.
        Your current food subtotal is ₹{foodSubtotal.toFixed(2)}.
      </p>

      <div className="offers-grid">
        {foodOffers.map((offer) => {
          const eligible = foodSubtotal >= offer.minimumFoodSubtotal;

          return (
            <div key={offer.code} className="offer-card">
              <img src={offer.image} alt="" />
              <div className="offer-card-content">
                <span className="offer-badge">
                  {offer.discountPercent
                    ? `${offer.discountPercent}% OFF`
                    : `₹${offer.discountAmount} OFF`}
                </span>
                <h2>{offer.title}</h2>
                <p>{offer.description}</p>
                <p className="offer-minimum">
                  Minimum food subtotal: ₹{offer.minimumFoodSubtotal}
                </p>
                <p className={eligible ? "offer-eligibility eligible" : "offer-eligibility"}>
                  {eligible
                    ? "Available on your cart"
                    : `Add ₹${(offer.minimumFoodSubtotal - foodSubtotal).toFixed(2)} more in food`}
                </p>
                <p className="offer-code">
                  Use code <strong>{offer.code}</strong> at checkout
                </p>
                <button onClick={() => navigate(eligible ? "/checkout" : "/menu")}>
                  {eligible ? "Continue to Checkout" : "Explore the Menu"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Offers;