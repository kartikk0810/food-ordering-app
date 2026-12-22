import RestaurantCard from "./RestaurantCard";
import { useState, useEffect } from "react";

const Body = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  useEffect(() => {
    fetchData();
  }, []);

const fetchData = async() =>{
  const Data = await fetch ("https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.4421257&lng=77.0652025&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");

  const json = await Data.json();
  console.log(json);
  setListOfRestaurants(json.data.cards[4].card.card.gridElements.infoWithStyle.restaurants);
  
};
  return (
    <div className="body">
      <div className="filter">
        <button
          className="filter-btn"
          onClick={() => {
            const filteredList = listOfRestaurants.filter(
              (res) => res.info.avgRating > 4.5,
            );
            setListOfRestaurants(filteredList);
          }}
        >
          Top Rated Restaurant
        </button>
      </div>

      <div className="restaurant-container">
        {listOfRestaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.info.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
