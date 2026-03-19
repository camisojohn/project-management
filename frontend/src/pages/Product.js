import React, { useState } from "react";
import "../styles/product.css";
// Navbar component imported to be used here
import Navbar from "../components/Navbar";

const productsData = [
  {
    id: 1,
    name: "Ryzen 7X00 DC800",
    category: "PC Set",
    description: "Short Product Description here.",
    price: "PHP 12,000.00",
    img: "https://via.placeholder.com/240x180.png?text=PC+Set+Image",
  },
  {
    id: 2,
    name: "Light Keyboard",
    category: "PC Accessories",
    description: "Short Product Description here.",
    price: "PHP 1,200.00",
    img: "https://via.placeholder.com/240x180.png?text=Keyboard",
  },
  {
    id: 3,
    name: "Dell X1700",
    category: "Laptops",
    description: "Short Product Description here.",
    price: "PHP 45,000.00",
    img: "https://via.placeholder.com/240x180.png?text=Dell+Laptop",
  },
  {
    id: 4,
    name: "Lan Cable",
    category: "Cable & Wires",
    description: "Short Product Description here.",
    price: "PHP 350.00",
    img: "https://via.placeholder.com/240x180.png?text=Lan+Cable",
  },
];

function Products() {
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((item) => item !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  return (
    <div>
      {/* Integrated your simplified Navbar */}
      <Navbar />

      <main style={{ marginTop: "20px" }}>
        <h2 className="section-title">A&R Products</h2>
        
        {/* Simple Search Bar without FA Icons */}
        <div className="search-container" style={{ textAlign: "center", marginBottom: "20px" }}>
           <input 
            type="text" 
            placeholder="Search products... 🔍" 
            style={{ color: "#333", padding: "10px", width: "60%", borderRadius: "5px", border: "1px solid #ccc" }}
           />
        </div>

        <div className="product-grid">
          {productsData.map((product) => (
            <div key={product.id} className="card">
              <div
                className={`wishlist-btn ${wishlist.includes(product.id) ? "active" : ""}`}
                onClick={() => toggleWishlist(product.id)}
                style={{ cursor: "pointer" }}
              >
                {/* Replaced FaHeart with Emoji */}
                {wishlist.includes(product.id) ? "❤️" : "🤍"}
              </div>
              <img src={product.img} alt={product.name} className="product-img" />
              <div className="category">{product.category}</div>
              <div className="product-name">{product.name}</div>
              <p className="description">{product.description}</p>
              <div className="card-footer">
                <div className="price">{product.price}</div>
                <button className="add-btn">Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Products;