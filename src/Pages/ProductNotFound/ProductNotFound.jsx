import "./ProductNotFound.css";

const ProductNotFound = ({ searchText }) => {
    return (
        <div className="p-n-f-container">
            <i className="fa-regular fa-face-frown"></i>
            <h2>Sorry!</h2>
            <p>The product you've searched <span>"{searchText}"</span> is not available at this moment.</p>
            <p>Try searching for different products. Thank you!</p>
        </div>
    );
};

export default ProductNotFound;
