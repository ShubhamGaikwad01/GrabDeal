import { newArrivalProducts } from "../../Data/Products";
import Card from "../../Common/Card/Card";
import "./NewArrival.css";
import Button from "../../Common/Button/Button";
import { useNavigate } from "react-router-dom";

const NewArrival = ({ cartProducts, addToCart, addToWishlist, wishlistProduct, removeFromWishlist }) => {
  const navigate = useNavigate();

  return (
    <div className="new-arrival-container">
      <div className="image-container">
        <img src="/image/New_arrival_bg.jpg" alt="New Arrival Bg" />
        <h1>Limited Stock Available!</h1>
        <p>Don't miss out! Grab your favourite products before they're gone. Shop now and enjoy amazing deals!</p>
        <Button text="Explore Products Now!" onClick={() => navigate("/allProducts")} />
      </div>

      <div className="products-container">
        <Card
          title="New Arrivals"
          products={newArrivalProducts}
          cartProducts={cartProducts}
          addToCart={addToCart}
          addToWishlist={addToWishlist}
          wishlistProduct={wishlistProduct}
          removeFromWishlist={removeFromWishlist}
        />
      </div>
    </div>
  );
};

export default NewArrival;
