
import Button from "../../Common/Button/Button";
import "./CheckoutForm.css";
import { toast } from "react-toastify";

const CheckoutForm = ({ clearCart }) => {

    const handleOnSubmit = (e) => {
        e.preventDefault();

        e.target.reset();

        toast.success("Order Placed!");

        clearCart();
    };

    return (
        <div className="form-container">
            <div className="form">
                <form onSubmit={handleOnSubmit}>
                    <h1>Delivery Details</h1>

                    <label htmlFor="fullName">Full Name</label>
                    <input type="text" id="fullName" name="fullName" placeholder="Enter full name" required />

                    <label htmlFor="mobile">Mobile Number</label>
                    <input type="tel" id="mobile" name="mobile" placeholder="Enter mobile number" maxLength={10} minLength={10} required />

                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="Enter email id" required />

                    <label htmlFor="address">Full Address</label>
                    <textarea id="address" name="address" placeholder="Enter your delivery address" required></textarea>

                    <label htmlFor="city">City</label>
                    <input type="text" id="city" name="city" placeholder="Enter your city" required />

                    <label htmlFor="pinCode">PIN Code</label>
                    <input type="tel" id="pinCode" name="pinCode" placeholder="Enter PIN code" maxLength={6} required />

                    <Button text="Place Order" type="submit" />
                </form>
            </div>
        </div>
    );
};

export default CheckoutForm;
