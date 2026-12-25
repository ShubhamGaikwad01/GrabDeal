import { useNavigate } from "react-router-dom";
import "./ArrowButton.css";

const ArrowButton = () => {
    const navigate = useNavigate();

    return (
        <div className="arrow-button-container">
            <button className="arrow-button" onClick={() => navigate("/")}>
                <i className="fa-solid fa-arrow-left"></i>
            </button>
        </div>
    );
};

export default ArrowButton;
