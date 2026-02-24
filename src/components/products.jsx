import React from "react";
import "./Products.css";

const products = [
  {
    id: 1,
    name: "iPhone 18",
    price: 120000,
    image: "https://thesmartprix.in/wp-content/uploads/2023/07/i-Phone-18-860x573.png",
  },
  {
    id: 2,
    name: "Samsung Galaxy S23 Ultra",
    price: 80000,
    image: "https://m.media-amazon.com/images/I/71JnINnJe6L.jpg",
  },
  {
    id: 3,
    name: "Vivo V29 5G",
    price: 18000,
    image: "https://m.media-amazon.com/images/I/71Ybh7jdwLL.jpg",
  },
];

const Products = () => {
  const handleAddToCart = (product) => {
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="products-container">
      <h2 className="products-title">Our Products</h2>

      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />

            <h3>{product.name}</h3>
            <p className="product-price">${product.price.toFixed(2)}</p>

            <button
              className="add-to-cart-btn"
              onClick={() => handleAddToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;