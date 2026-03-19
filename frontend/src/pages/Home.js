import React, { useState } from "react";

import Navbar from "../components/Navbar";
import "../styles/home.css";
import laptop from "../assets/laptop.png";
import pc from "../assets/pc.png";
import user from "../assets/user.jpg";

function Home() {
  // Track which products are wishlisted
  const [wishlist, setWishlist] = useState({});

  const toggleWishlist = (id) => {
    setWishlist((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div>
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero hero1">
        <div className="hero-text">
          <h1>POWERING YOUR<br /> DIGITAL WORLD</h1>
          <p>A&R Shop brings you affordable tech with the best deals online.</p>
          <button className="shop-btn">SHOP NOW</button>
        </div>
        <div className="hero-image">
          <img src={laptop} alt="Laptop" />
        </div>
      </section>

      {/* SEARCH HERO */}
      <section className="hero hero2">
        <div className="hero2-content">
          <h2>
            Looking for something <span>A&Rmazing?</span>
          </h2>
          <input
            type="text"
            className="search-box"
            placeholder="Search products..."
          />
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="featured">
        <h2>Featured Products</h2>
        <div className="product-grid">

          {/* Gaming PC */}
          <div className="deal-card">
            <div
              className="wishlist-icon"
              onClick={() => toggleWishlist("gamingPC")}
              style={{ cursor: "pointer" }}
            >
              {wishlist["gamingPC"] ? "❤️" : "🤍"}
            </div>
            <img src={pc} alt="Gaming PC Set" />
            <p className="category">Gaming PC</p>
            <h4>Gaming PC Set</h4>
            <div className="hero-style-specs">
              <ul>
                <li><strong>CPU:</strong> Ryzen 5 5600X</li>
                <li><strong>GPU:</strong> RTX 3060 12GB</li>
                <li><strong>Cooling:</strong> RGB Liquid</li>
              </ul>
            </div>
            <div className="card-footer">
              <span className="price">₱45,999</span>
              <button className="add-to-cart">ADD TO CART</button>
            </div>
          </div>

          {/* Office PC */}
          <div className="deal-card">
            <div
              className="wishlist-icon"
              onClick={() => toggleWishlist("officePC")}
              style={{ cursor: "pointer" }}
            >
              {wishlist["officePC"] ? "❤️" : "🤍"}
            </div>
            <img src={pc} alt="Office PC Set" />
            <p className="category">Workstation</p>
            <h4>Office PC Set</h4>
            <div className="hero-style-specs">
              <ul>
                <li><strong>CPU:</strong> Intel Core i5</li>
                <li><strong>RAM:</strong> 16GB DDR4</li>
                <li><strong>OS:</strong> Windows 11 Pro</li>
              </ul>
            </div>
            <div className="card-footer">
              <span className="price">₱22,499</span>
              <button className="add-to-cart">ADD TO CART</button>
            </div>
          </div>

          {/* Gaming Laptop */}
          <div className="deal-card">
            <div
              className="wishlist-icon"
              onClick={() => toggleWishlist("gamingLaptop")}
              style={{ cursor: "pointer" }}
            >
              {wishlist["gamingLaptop"] ? "❤️" : "🤍"}
            </div>
            <img src={laptop} alt="Gaming Laptop" />
            <p className="category">Laptops</p>
            <h4>Gaming Laptop</h4>
            <div className="hero-style-specs">
              <ul>
                <li><strong>Display:</strong> 144Hz FHD</li>
                <li><strong>GPU:</strong> RTX 4050</li>
                <li><strong>SSD:</strong> 512GB SSD</li>
              </ul>
            </div>
            <div className="card-footer">
              <span className="price">₱65,999</span>
              <button className="add-to-cart">ADD TO CART</button>
            </div>
          </div>

          {/* Student Laptop */}
          <div className="deal-card">
            <div
              className="wishlist-icon"
              onClick={() => toggleWishlist("studentLaptop")}
              style={{ cursor: "pointer" }}
            >
              {wishlist["studentLaptop"] ? "❤️" : "🤍"}
            </div>
            <img src={laptop} alt="Student Laptop" />
            <p className="category">Education</p>
            <h4>Student Laptop</h4>
            <div className="hero-style-specs">
              <ul>
                <li><strong>Weight:</strong> 1.4kg Light</li>
                <li><strong>Battery:</strong> 10 Hours</li>
                <li><strong>CPU:</strong> Intel i3</li>
              </ul>
            </div>
            <div className="card-footer">
              <span className="price">₱29,999</span>
              <button className="add-to-cart">ADD TO CART</button>
            </div>
          </div>

        </div>
      </section>

      {/* HOT DEALS */}
      <section className="hot-deals">
        <h2>HOT DEALS!</h2>
        <div className="product-grid">

          <div className="deal-card">
            <div
              className="wishlist-icon"
              onClick={() => toggleWishlist("ryzenPC")}
              style={{ cursor: "pointer" }}
            >
              {wishlist["ryzenPC"] ? "❤️" : "🤍"}
            </div>
            <img src={pc} alt="Ryzen PC" />
            <p className="category">PC Set</p>
            <h4>Ryzen 7X00 DC800</h4>
            <div className="hero-style-specs">
              <ul>
                <li><strong>CPU:</strong> Ryzen 7 7700X</li>
                <li><strong>GPU:</strong> RTX 4060 Ti</li>
                <li><strong>RAM:</strong> 16GB DDR5</li>
              </ul>
            </div>
            <div className="card-footer">
              <span className="price">PHP 12,000.00</span>
              <button className="add-to-cart">ADD TO CART</button>
            </div>
          </div>

          <div className="deal-card">
            <div
              className="wishlist-icon"
              onClick={() => toggleWishlist("keyboard")}
              style={{ cursor: "pointer" }}
            >
              {wishlist["keyboard"] ? "❤️" : "🤍"}
            </div>
            <img src={laptop} alt="Keyboard" />
            <p className="category">PC Accessories</p>
            <h4>Light Keyboard</h4>
            <div className="hero-style-specs">
              <ul>
                <li><strong>Type:</strong> Mechanical</li>
                <li><strong>Switch:</strong> Blue Clicky</li>
                <li><strong>LED:</strong> Rainbow RGB</li>
              </ul>
            </div>
            <div className="card-footer">
              <span className="price">PHP 1,200.00</span>
              <button className="add-to-cart">ADD TO CART</button>
            </div>
          </div>

          <div className="deal-card">
            <div
              className="wishlist-icon"
              onClick={() => toggleWishlist("dellLaptop")}
              style={{ cursor: "pointer" }}
            >
              {wishlist["dellLaptop"] ? "❤️" : "🤍"}
            </div>
            <img src={laptop} alt="Dell Laptop" />
            <p className="category">Laptops</p>
            <h4>Dell X1700</h4>
            <div className="hero-style-specs">
              <ul>
                <li><strong>Screen:</strong> 15.6" FHD</li>
                <li><strong>CPU:</strong> Core i7-12th</li>
                <li><strong>SSD:</strong> 512GB NVMe</li>
              </ul>
            </div>
            <div className="card-footer">
              <span className="price">PHP 45,000.00</span>
              <button className="add-to-cart">ADD TO CART</button>
            </div>
          </div>

          <div className="deal-card">
            <div
              className="wishlist-icon"
              onClick={() => toggleWishlist("lanCable")}
              style={{ cursor: "pointer" }}
            >
              {wishlist["lanCable"] ? "❤️" : "🤍"}
            </div>
            <img src={pc} alt="Lan Cable" />
            <p className="category">Cable & Wires</p>
            <h4>Lan Cable</h4>
            <div className="hero-style-specs">
              <ul>
                <li><strong>Type:</strong> Cat6 RJ45</li>
                <li><strong>Length:</strong> 10 Meters</li>
                <li><strong>Speed:</strong> 1000Mbps</li>
              </ul>
            </div>
            <div className="card-footer">
              <span className="price">PHP 350.00</span>
              <button className="add-to-cart">ADD TO CART</button>
            </div>
          </div>

        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials">
        <h3>HEAR FROM THE PEOPLE WHO TRUST A&R COMPUTER TRADING.</h3>
        <p className="subtext">See why our customers love shopping with A&R Computer Trading.</p>
        <div className="testimonial-container">

          <div className="testimonial-card">
            <img src={user} alt="User" className="user-img" />
            <div className="testimonial-content">
              <h4>Juan Dela Cruz</h4>
              <p>Great quality products and fast shipping! My gaming PC arrived in perfect condition.</p>
              <div className="stars">★★★★★</div>
            </div>
          </div>

          <div className="testimonial-card">
            <img src={user} alt="User" className="user-img" />
            <div className="testimonial-content">
              <h4>Maria Santos</h4>
              <p>Best tech shop in the area. Very affordable prices and the staff is helpful.</p>
              <div className="stars">★★★★★</div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

export default Home;