import { useNavigate } from "react-router-dom";
import categories from "../../Data/Categories";
import "./ProductsCategories.css";

const ProductsCategories = () => {
    const navigate = useNavigate();

    return (
        <div className="products-categories-container">
            <div className="category-title-container">
                <h1 className="category-title">Shop By Category</h1>
            </div>
            <div className="category-container">
                {categories.map((category) => (
                    <div className="category" key={category.id} onClick={() => navigate(category.path)}>
                        <div className="category-image">
                            <img src={category.image} alt={category.name} />
                        </div>
                        <div className="category-type">
                            <h2>{category.name}</h2>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductsCategories;
