import "./Service.css";

const Service = () => {
    return (
        <div className="services-container">
            <div className="services-box">
                <i className="fa-solid fa-truck"></i>
                <h3>Free Shipping</h3>
                <p>On orders above ₹499</p>
            </div>
            <div className="services-box">
                <i className="fa-solid fa-rotate-left"></i>
                <h3>10 Days Return</h3>
                <p>Easy returns</p>
            </div>
            <div className="services-box">
                <i className="fa-solid fa-shield-halved"></i>
                <h3>Secure Payment</h3>
                <p>100% secure transactions</p>
            </div>
            <div className="services-box">
                <i className="fa-solid fa-headset"></i>
                <h3>24/7 Support</h3>
                <p>We are here to help</p>
            </div>
        </div>
    );
};

export default Service;
