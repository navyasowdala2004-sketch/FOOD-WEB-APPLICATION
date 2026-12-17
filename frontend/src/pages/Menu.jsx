
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import SearchBar from "../components/SearchBar";
import FoodCard from "../components/FoodCard";
import { featuredFoods } from "../data/featuredFoods";

function MenuContent({ initialSearchTerm }) {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);

  useEffect(() => {
    let isActive = true;

    const fetchFoods = async () => {
      try {
        const API =
          import.meta.env.DEV &&
          window.location.hostname.includes("localhost")
            ? "http://localhost:5000/api"
            : import.meta.env.VITE_API_URL ||
              "http://localhost:5000/api";

        const res = await axios.get(`${API}/foods`);
        const data = Array.isArray(res.data) ? res.data : res.data.foods || [];
        const existingNames = new Set(
          data.map((food) => food.name?.trim().toLowerCase())
        );

        if (isActive) {
          setFoods([
            ...data,
            ...featuredFoods.filter(
              (food) => !existingNames.has(food.name.toLowerCase())
            ),
          ]);
        }
      } catch (error) {
        console.error("Food fetching error:", error);
        if (isActive) {
          setFoods(featuredFoods);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchFoods();
    return () => {
      isActive = false;
    };
  }, []);

  const filteredFoods = foods.filter((food) =>
    food.name?.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  return (
    <div className="menu-container">
      <h1 className="menu-title">Food Menu</h1>

      {/* Search bar stays visible */}
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {loading ? (
        <h2>Loading...</h2>
      ) : filteredFoods.length === 0 ? (
        <h2>No Foods Found</h2>
      ) : (
        <div className="food-grid">
          {filteredFoods.map((food) => (
            <div
              className="menu-food-wrapper"
              key={food._id || food.id}
              style={{
                width: "220px",
                maxWidth: "100%",
                minWidth: 0,
                overflow: "hidden",
                boxSizing: "border-box",
              }}
            >
              <FoodCard
                food={food}
                className="menu-food-card"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Menu() {
  const location = useLocation();
  const initialSearchTerm =
    new URLSearchParams(location.search).get("search") || "";

  return (
    <MenuContent
      key={location.search}
      initialSearchTerm={initialSearchTerm}
    />
  );
}

export default Menu;
