import { useState } from "react";
import "./Header.css";
import { NavLink, useNavigate, useLocation } from "react-router-dom";

const Header = ({ count, wishlistCount }) => {
  const [searchText, setSearchText] = useState("");
  const [showCategory, setShowCategory] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const categories = [
    { name: "All Products", path: "/allProducts" },
    { name: "Mobiles", path: "/mobiles" },
    { name: "Clothing", path: "/clothing" },
    { name: "Electronics", path: "/electronics" },
    { name: "Footwear", path: "/footwear" },
    { name: "Home & Furniture", path: "/homeFurnitureProduct" },
    { name: "Beauty", path: "/beautyProducts" }
  ];

  const handleSearch = (e) => {
    const searchValue = e.target.value;
    setSearchText(searchValue);
    if (searchValue.trim() !== "") {
      navigate(`/search?q=${encodeURIComponent(searchValue.trim())}`);
    } else if (location.pathname === "/search") {
      navigate("/");
    }
  };

  const handleCategoryClick = (path) => {
    navigate(path);
    setShowCategory(false);
  };

  return (
    <nav className="navbar">
      <div className="logo-container">
        <span className="logo">
          Grab<span>Deal</span>
        </span>
      </div>
      <div className="search-bar">
        <div className="search-icon">
          <i className="fa-solid fa-magnifying-glass"></i>
        </div>
        <div className="search-input-bar">
          <input type="text" placeholder="Search for Product" value={searchText} onChange={handleSearch} />
        </div>
      </div>
      <div className="list-container">
        <NavLink to="/">Home</NavLink>
        <div className="category-dropdown">
          <button type="button" className="category-button" onClick={() => setShowCategory(!showCategory)}>
            Category{" "}
            <i className="fa-solid fa-chevron-down"></i>
          </button>
          {showCategory && (
            <div className="category-menu">
              {categories.map((category) => (
                <button type="button" key={category.path} onClick={() => handleCategoryClick(category.path)}>
                  {category.name}
                </button>
              ))}
            </div>
          )}
        </div>
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/support">Support</NavLink>
      </div>
      <div className="wishlist-cart-container">
        <div className="wishlist-container">
          <button type="button" className="wishlist-logo" onClick={() => navigate("/wishlistcart")}>
            <i className="fa-regular fa-heart"></i>
          </button>
          <div className="wishlist-count">
            <p>{wishlistCount}</p>
          </div>
        </div>
        <div className="cart-container">
          <button type="button" className="cart-logo" onClick={() => navigate("/cart")}>
            <i className="fa-solid fa-cart-shopping"></i>
          </button>
          <div className="cart-count">
            <p>{count}</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;