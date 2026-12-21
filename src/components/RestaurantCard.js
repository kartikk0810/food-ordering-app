import { CDN_URL } from "../utils/constant";

const RestaurantCard = (props) => {
  const { resData } = props;
  
  return (
    <div className="restaurant-card">
      <img
        className="restaurant-logo"
      src={ CDN_URL  + resData.info.cloudinaryImageId}
        alt={resData.info.name}
      />
      <h3>{resData.info.name}</h3>
      <h4>{resData.info.cuisines.join(" , ")} </h4>
      <h4>{resData.info.avgRating}</h4>
      <h4>{resData.info.deliveryTime}</h4>
      <h4>{resData.info.costForTwo}</h4>
      {/* <h4>{resData.info.sla.deliveryTime} mins</h4> */}
      {/* <h4>{resData.info.locality}</h4> */}
    </div>
  );
};

export default RestaurantCard;
