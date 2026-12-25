import "./NoProductInCategory.css";

const NoProductInCategory = () => {
    return (
        <div className="no-products">
            <i className="fa-regular fa-face-frown"></i>
            <h2>Sorry!</h2>
            <p>We currently have no products available in this category.</p>
        </div>
    );
};

export default NoProductInCategory;
