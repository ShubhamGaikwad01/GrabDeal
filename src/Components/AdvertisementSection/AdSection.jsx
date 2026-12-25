import "./AdSection.css";
import Button from "../../Common/Button/Button";
import { useNavigate } from "react-router-dom";

const AdSection = () => {
  const navigate = useNavigate();

  return (
    <div>
      <div className="adSection-container">
        <div className="adSection">
          <div className="adSection-Left">
            <div className="offer-section">
              <p>Limited Time Deal!</p>
              <h1>Discover Products You'll Love</h1>
              <h2>UPTO 50% OFF!</h2>
              <p>Don't waste your time scrolling pages hurry up and order fast</p>
              <Button text="Browse Products" onClick={() => navigate("/allProducts")} />
            </div>
          </div>
          <div className="adSection-right">
            <img src="/image/Adsection_image.png" alt="" height="100%" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdSection;
