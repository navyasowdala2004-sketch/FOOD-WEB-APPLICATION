
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import FoodCard from "../components/FoodCard";
import { featuredFoods } from "../data/featuredFoods";
import { foodOffers } from "../data/offers";

function Home() {
  console.log("Home page loaded");

  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  return (
    <>
      {/* Hero Section */}
      <div
        className="hero"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200')",
          height: "350px",
          minHeight: "350px",
          maxHeight: "350px",
          width: "100%",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          overflow: "visible",
        }}
      >
        <div className="overlay">
          <h1>Delicious Food Delivered To You</h1>

          <SearchBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />
        </div>
      </div>

      {/* Offers Section */}
      <section className="offers">
        <h2>Today's Offers</h2>

        <div className="offer-list">
          {foodOffers.map((offer) => (
            <div className="offer-card home-offer-card" key={offer.code}>
              <span className="home-offer-tag">{offer.code}</span>
              <h3>{offer.title}</h3>
              <p>{offer.description}</p>
              <p>On food orders of ₹{offer.minimumFoodSubtotal} or more</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Foods */}
      <section className="foods">
        <h2>Popular Foods</h2>

        <div className="food-container home-food-container">
          {featuredFoods.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
              className="home-food-card"
            />
          ))}
        </div>

        <button
          className="view-menu-btn"
          onClick={() => navigate("/menu")}
        >
          View Full Menu
        </button>
      </section>
    </>
  );
}

export default Home;
