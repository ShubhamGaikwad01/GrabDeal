import Button from "../../Common/Button/Button";
import "./Support.css";

const Support = () => {
    return (
        <div className="support-container">
            <div className="support-header">
                <h1>How Can We Help You?</h1>
                <p>We're here to help you with your orders, products, payments, and other questions.</p>
            </div>

            <div className="support-content">
                <div className="support-card">
                    <i className="fa-solid fa-box"></i>
                    <h2>Order Issues</h2>
                    <p>Having issue with your order? Get help with delivery, cancellation, or order status.</p>
                    <Button text="Get Help" />
                </div>

                <div className="support-card">
                    <i className="fa-solid fa-credit-card"></i>
                    <h2>Payment Issues</h2>
                    <p>Facing a payment problem? We can help you with failed or pending payments.</p>
                    <Button text="Get Help" />
                </div>

                <div className="support-card">
                    <i className="fa-solid fa-rotate-left"></i>
                    <h2>Returns & Refunds</h2>
                    <p>Need help returning a product or checking your refund status?</p>
                    <Button text="Get Help" />
                </div>

                <div className="support-card">
                    <i className="fa-solid fa-user"></i>
                    <h2>Account Help</h2>
                    <p>Get assistance with your account, login, or profile-related issues.</p>
                    <Button text="Get Help" />
                </div>
            </div>

            <div className="contact-support">
                <h2>Still Need Help?</h2>
                <p>Contact our support team and we'll be happy to help you.</p>

                <div className="contact-options">
                    <div>
                        <i className="fa-solid fa-envelope"></i>
                        <span>support@grabdeal.com</span>
                    </div>

                    <div>
                        <i className="fa-solid fa-phone"></i>
                        <span>+91 12345 01234</span>
                    </div>
                </div>

                <Button text="Contact Support" />
            </div>
        </div>
    );
};

export default Support;
